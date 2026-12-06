import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Calendar,
  CheckCircle,
  Wallet,
} from 'lucide-react';
import {
  ApiAccountPayableInstallment,
  ApiAccountPayableItem,
} from '../../services/accountPayableApiService';
import { usePayAccountPayableMutation } from '../../hooks/useAccountPayableApiQueries';
import { useDashboardAvailabilityAccountsQuery } from '../../hooks/useDashboardApiQueries';
import { useCostCentersQuery } from '../../hooks/useFinancialRecordsApiQueries';
import { useAuthStore } from '../../store/useAuthStore';
import { useTranslation } from '../../i18n/useTranslation';
import {
  CurrencyFormatter,
  formatCurrency,
  formatDateDDMMYYYY,
  getLocaleForSymbol,
  isSameCurrency,
  resolveCurrencySymbol,
} from '../../lib/formatters';
import { VoucherUpload } from '../common/VoucherUpload';
import {
  Badge,
  Button,
  Checkbox,
  FormField,
  Modal,
  MoneyInput,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui';
import {
  getInstallmentPendingAmount,
  getPayableSelectableInstallments,
  getPayableStatusMeta,
  isInstallmentOverdue,
  isPayableOverdue,
} from './payableFormatters';

interface PayAccountPayableModalProps {
  isOpen: boolean;
  onClose: () => void;
  payable: ApiAccountPayableItem;
  fallbackCurrency: string;
  initialInstallmentIds?: string[];
  onPaid: (message: string) => void;
}

const FORM_ID = 'pay-account-payable-form';

function toMoneyDisplay(amount: number, symbol: string): string {
  if (!amount || isNaN(amount) || amount <= 0) return '';
  const digits = String(Math.round(amount * 100));
  return CurrencyFormatter.formatInput(digits, symbol);
}

export const PayAccountPayableModal: React.FC<PayAccountPayableModalProps> = ({
  isOpen,
  onClose,
  payable,
  fallbackCurrency,
  initialInstallmentIds,
  onPaid,
}) => {
  const { t } = useTranslation();
  const tp = t.commitments.payables;

  const currencySymbol = resolveCurrencySymbol(payable.symbol || fallbackCurrency);
  const locale = getLocaleForSymbol(currencySymbol);
  const formatMoney = (amount: number) =>
    formatCurrency(amount, currencySymbol, locale);

  const churchId = useAuthStore((s) => s.churchSession?.churchId);
  const payableOverdue = isPayableOverdue(payable);
  const payableStatus = getPayableStatusMeta(
    payable.status,
    payableOverdue,
    tp
  );

  const selectableInstallments = useMemo(
    () => getPayableSelectableInstallments(payable),
    [payable]
  );

  const initialSelection = useMemo(() => {
    const allowedIds = new Set(
      selectableInstallments.map((installment) => installment.installmentId)
    );
    const requested = (initialInstallmentIds || []).filter((id) =>
      allowedIds.has(id)
    );
    return requested.length > 0
      ? requested
      : selectableInstallments.map((installment) => installment.installmentId);
  }, [initialInstallmentIds, selectableInstallments]);

  const [selectedIds, setSelectedIds] = useState<string[]>(initialSelection);
  const [editedAmount, setEditedAmount] = useState<{
    display: string;
    value: number;
  } | null>(null);
  const [accountId, setAccountId] = useState('');
  const [costCenterId, setCostCenterId] = useState('');
  const [voucher, setVoucher] = useState<File | undefined>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { data: accounts = [], isLoading: accountsLoading } =
    useDashboardAvailabilityAccountsQuery();
  const { data: costCenters = [], isLoading: costCentersLoading } =
    useCostCentersQuery();

  const availableAccounts = useMemo(
    () =>
      accounts.filter(
        (account) =>
          account.active &&
          account.churchId === churchId &&
          isSameCurrency(account.symbol, currencySymbol)
      ),
    [accounts, churchId, currencySymbol]
  );

  const selectedAccount = useMemo(
    () =>
      availableAccounts.find(
        (account) => account.availabilityAccountId === accountId
      ) || null,
    [availableAccounts, accountId]
  );

  const voucherRequired = Boolean(
    selectedAccount &&
      selectedAccount.accountType?.toUpperCase() !== 'CASH'
  );

  const selectedInstallments = useMemo(
    () =>
      selectableInstallments.filter((installment) =>
        selectedIds.includes(installment.installmentId)
      ),
    [selectableInstallments, selectedIds]
  );

  const selectedPending = useMemo(
    () =>
      selectedInstallments.reduce(
        (sum, installment) => sum + getInstallmentPendingAmount(installment),
        0
      ),
    [selectedInstallments]
  );

  const amount = editedAmount?.value ?? selectedPending;
  const amountDisplay =
    editedAmount?.display ??
    (selectedPending > 0 ? toMoneyDisplay(selectedPending, currencySymbol) : '');

  const payment = usePayAccountPayableMutation();

  const close = () => {
    if (!payment.isPending) onClose();
  };

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[field];
        return next;
      });
    }
  };

  const toggleInstallment = (
    installment: ApiAccountPayableInstallment,
    checked: boolean
  ) => {
    setSelectedIds((previous) =>
      checked
        ? [...previous, installment.installmentId]
        : previous.filter((id) => id !== installment.installmentId)
    );
    setEditedAmount(null);
    clearFieldError('installments');
    clearFieldError('amount');
  };

  const allSelected =
    selectableInstallments.length > 0 &&
    selectedIds.length === selectableInstallments.length;

  const toggleAll = () => {
    setSelectedIds(
      allSelected
        ? []
        : selectableInstallments.map((installment) => installment.installmentId)
    );
    setEditedAmount(null);
    clearFieldError('installments');
    clearFieldError('amount');
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (selectedIds.length === 0) {
      nextErrors.installments = tp.form.errInstallmentsRequired;
    }
    if (
      selectedIds.length > 0 &&
      (!Number.isFinite(amount) ||
        amount <= 0 ||
        amount > selectedPending + 0.005)
    ) {
      nextErrors.amount = tp.errPaymentAmount;
    }
    if (!accountId) {
      nextErrors.accountId = tp.errAccountRequired;
    }
    if (!costCenterId) {
      nextErrors.costCenterId = tp.errCostCenterRequired;
    }
    if (voucherRequired && !voucher) {
      nextErrors.voucher = tp.voucherRequired;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    if (!validate()) return;

    const sortedInstallments = [...selectedInstallments].sort((a, b) =>
      a.dueDate.localeCompare(b.dueDate)
    );

    try {
      await payment.mutateAsync({
        accountPayableId: payable.accountPayableId,
        installmentIds: sortedInstallments.map(
          (installment) => installment.installmentId
        ),
        availabilityAccountId: accountId,
        costCenterId,
        amount: Number(amount.toFixed(2)),
        file: voucherRequired ? voucher : undefined,
      });

      onPaid(tp.successPaid);
      onClose();
    } catch (error: any) {
      setSubmitError(error?.message || tp.errPaymentGeneric);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={close} size="2xl">
      <Modal.Header
        title={tp.paymentModalTitle}
        subtitle={tp.paymentModalSubtitle}
        icon={<CheckCircle className="w-5 h-5 text-[#3bd501]" />}
        onClose={close}
      />

      <Modal.Body>
        <form id={FORM_ID} onSubmit={handleSubmit} className="space-y-4">
          {submitError && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 flex items-start gap-2.5 text-xs text-rose-800 dark:text-rose-200">
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Payable summary */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-bold text-slate-900 dark:text-white text-sm truncate">
                  {payable.supplier?.name || '—'}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {payable.description}
                </p>
              </div>
              <Badge variant={payableStatus.variant} size="sm">
                {payableStatus.label}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-200 dark:border-slate-700">
              <div>
                <span className="text-[10px] text-slate-400 block">
                  {tp.totalAmountLabel}
                </span>
                <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-white text-sm">
                  {formatMoney(payable.amountTotal ?? 0)}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">
                  {tp.paidAmountLabel}
                </span>
                <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400 text-sm">
                  {formatMoney(payable.amountPaid ?? 0)}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">
                  {tp.pendingAmountLabel}
                </span>
                <span className="font-mono font-bold tabular-nums text-amber-700 dark:text-amber-400 text-sm">
                  {formatMoney(payable.amountPending ?? 0)}
                </span>
              </div>
            </div>
          </div>

          {/* Installments selection */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#462371] dark:text-purple-300" />
                <span>{tp.selectInstallments}</span>
              </h4>

              {selectableInstallments.length > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={toggleAll}
                >
                  {allSelected ? tp.clearSelection : tp.selectAllInstallments}
                </Button>
              )}
            </div>

            {errors.installments && (
              <p className="text-[11px] font-medium text-rose-500">
                {errors.installments}
              </p>
            )}

            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <tr>
                      <TableHead>{tp.selectInstallments}</TableHead>
                      <TableHead>{tp.colInstallmentNum}</TableHead>
                      <TableHead>{tp.colDueDate}</TableHead>
                      <TableHead align="right">{tp.totalAmountLabel}</TableHead>
                      <TableHead align="right">{tp.colPending}</TableHead>
                      <TableHead align="center">{tp.colStatus}</TableHead>
                    </tr>
                  </TableHeader>
                  <TableBody>
                    {selectableInstallments.length === 0 ? (
                      <TableRow hoverable={false}>
                        <TableCell colSpan={6} className="text-center text-slate-400">
                          {tp.noInstallments}
                        </TableCell>
                      </TableRow>
                    ) : (
                      selectableInstallments.map((installment, index) => {
                        const pending = getInstallmentPendingAmount(installment);
                        const status = getPayableStatusMeta(
                          installment.status,
                          isInstallmentOverdue(installment),
                          tp
                        );

                        return (
                          <TableRow key={installment.installmentId}>
                            <TableCell>
                              <Checkbox
                                checked={selectedIds.includes(
                                  installment.installmentId
                                )}
                                aria-label={`${tp.selectInstallments} #${index + 1}`}
                                disabled={payment.isPending}
                                onChange={(event) =>
                                  toggleInstallment(
                                    installment,
                                    event.target.checked
                                  )
                                }
                              />
                            </TableCell>
                            <TableCell className="font-mono font-bold text-slate-700 dark:text-slate-300">
                              #{index + 1}
                            </TableCell>
                            <TableCell
                              nowrap
                              className="font-mono text-slate-700 dark:text-slate-300"
                            >
                              {formatDateDDMMYYYY(installment.dueDate)}
                            </TableCell>
                            <TableCell
                              align="right"
                              nowrap
                              className="font-mono font-bold tabular-nums text-slate-900 dark:text-white"
                            >
                              {formatMoney(installment.amount ?? 0)}
                            </TableCell>
                            <TableCell
                              align="right"
                              nowrap
                              className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-400"
                            >
                              {formatMoney(pending)}
                            </TableCell>
                            <TableCell align="center" nowrap>
                              <Badge variant={status.variant} size="xs">
                                {status.label}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>

          {/* Payment data */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label={tp.paymentAccount}
              required
              error={errors.accountId}
              hint={
                !accountsLoading && availableAccounts.length === 0
                  ? tp.noPaymentAccounts
                  : undefined
              }
            >
              <Select
                value={accountId}
                hasError={Boolean(errors.accountId)}
                disabled={accountsLoading || payment.isPending}
                onChange={(event) => {
                  const nextAccountId = event.target.value;
                  setAccountId(nextAccountId);
                  clearFieldError('accountId');

                  const nextAccount = availableAccounts.find(
                    (account) =>
                      account.availabilityAccountId === nextAccountId
                  );
                  if (
                    !nextAccount ||
                    nextAccount.accountType?.toUpperCase() === 'CASH'
                  ) {
                    setVoucher(undefined);
                    clearFieldError('voucher');
                  }
                }}
              >
                <option value="">{tp.selectPaymentAccount}</option>
                {availableAccounts.map((account) => (
                  <option
                    key={account.availabilityAccountId}
                    value={account.availabilityAccountId}
                  >
                    {account.accountName} ({account.symbol})
                  </option>
                ))}
              </Select>
            </FormField>

            <FormField
              label={tp.costCenterLabel}
              required
              error={errors.costCenterId}
            >
              <Select
                leftIcon={<Building2 className="w-3.5 h-3.5 text-slate-400" />}
                value={costCenterId}
                hasError={Boolean(errors.costCenterId)}
                disabled={costCentersLoading || payment.isPending}
                onChange={(event) => {
                  setCostCenterId(event.target.value);
                  clearFieldError('costCenterId');
                }}
              >
                <option value="">{tp.selectCostCenter}</option>
                {costCenters.map((costCenter) => (
                  <option key={costCenter.id} value={costCenter.id}>
                    {costCenter.name}
                  </option>
                ))}
              </Select>
            </FormField>

            <MoneyInput
              id="payable-payment-amount"
              label={tp.paymentAmount}
              required
              currencySymbol={currencySymbol}
              value={amountDisplay}
              error={errors.amount}
              disabled={payment.isPending || selectedIds.length === 0}
              onChange={(display, numeric) => {
                setEditedAmount({ display, value: numeric });
                clearFieldError('amount');
              }}
            />

            <div className="flex flex-col justify-end">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                {tp.selectedPending}
              </span>
              <span className="font-mono font-black tabular-nums text-[#FF9E01] text-sm">
                {formatMoney(selectedPending)}
              </span>
            </div>
          </div>

          {selectedAccount &&
            (voucherRequired ? (
              <VoucherUpload
                file={voucher}
                title={tp.paymentVoucher}
                helper={tp.paymentVoucherHelper}
                required
                error={
                  errors.voucher ||
                  (!voucher ? tp.voucherRequired : undefined)
                }
                disabled={payment.isPending}
                onSelect={(file) => {
                  setVoucher(file);
                  clearFieldError('voucher');
                }}
                onRemove={() => {
                  setVoucher(undefined);
                  clearFieldError('voucher');
                }}
              />
            ) : (
              <div className="p-3.5 rounded-2xl border border-[#FF9E01]/30 bg-[#FF9E01]/5 flex items-start gap-2.5 text-xs text-[#9e6200] dark:text-[#ffb333]">
                <Wallet className="w-4 h-4 text-[#FF9E01] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">{tp.cashPaymentTitle}</span>
                  <span className="text-[11px] opacity-80">
                    {tp.cashPaymentDescription}
                  </span>
                </div>
              </div>
            ))}
        </form>
      </Modal.Body>

      <Modal.Footer>
        <Button
          type="button"
          variant="outline"
          size="md"
          disabled={payment.isPending}
          onClick={close}
        >
          {t.common.cancel}
        </Button>
        <Button
          type="submit"
          form={FORM_ID}
          variant="primary"
          size="md"
          isLoading={payment.isPending}
          disabled={
            payment.isPending ||
            selectedIds.length === 0 ||
            selectableInstallments.length === 0
          }
        >
          {payment.isPending ? tp.submittingPayment : tp.submitPayment}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
