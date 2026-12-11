import React, { useState } from 'react';
import { HandCoins, Mail, Phone, IdCard, Calendar, User, Building2 } from 'lucide-react';
import { ApiAccountReceivableItem } from '../../services/accountReceivableApiService';
import { CurrencyFormatter, formatCurrency, formatDateDDMMYYYY, isSameCurrency, resolveCurrencySymbol } from '../../lib/formatters';
import { useDashboardAvailabilityAccountsQuery } from '../../hooks/useDashboardApiQueries';
import { usePayAccountReceivableMutation } from '../../hooks/useAccountReceivableApiQueries';
import { useAuthStore } from '../../store/useAuthStore';
import { VoucherUpload } from '../common/VoucherUpload';
import { useTranslation } from '../../i18n/useTranslation';
import {
  Modal,
  Button,
  Badge,
  EmptyState,
  Checkbox, FormField, MoneyInput, Select,
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '../ui';
import {
  getReceivableDebtorTypeLabel,
  getReceivableStatusMeta,
  getReceivableTypeLabel,
} from './receivableFormatters';

interface ViewAccountReceivableModalProps {
  isOpen: boolean;
  onClose: () => void;
  receivable: ApiAccountReceivableItem;
  fallbackCurrency: string;
  locale: string;
}

export const ViewAccountReceivableModal: React.FC<ViewAccountReceivableModalProps> = ({
  isOpen,
  onClose,
  receivable,
  fallbackCurrency,
  locale,
}) => {
  const { t } = useTranslation();
  const tr = t.commitments.receivables;

  const currencySymbol = resolveCurrencySymbol(receivable.symbol || fallbackCurrency);
  const formatMoney = (amount: number) => formatCurrency(amount, currencySymbol, locale);

  const statusMeta = getReceivableStatusMeta(receivable.status, tr);
  const typeLabel = getReceivableTypeLabel(receivable.type, tr);
  const debtorTypeLabel = getReceivableDebtorTypeLabel(receivable.debtor?.debtorType || '', tr);
  const installments = receivable.installments || [];
  const [step, setStep] = useState<'installments' | 'payment'>('installments');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [accountId, setAccountId] = useState('');
  const [file, setFile] = useState<File | undefined>();
  const [fileError, setFileError] = useState('');
  const selectFile = (candidate: File | undefined) => {
    if (!candidate) return;
    if (candidate.size > 10 * 1024 * 1024 || !(candidate.type.startsWith('image/') || candidate.type === 'application/pdf' || candidate.name.toLowerCase().endsWith('.pdf'))) {
      setFileError(tr.invalidVoucher);
      return;
    }
    setFileError('');
    setFile(candidate);
  };
  const [editedAmount, setEditedAmount] = useState<{ display: string; value: number } | null>(null);
  const { data: accounts = [], isLoading: accountsLoading } = useDashboardAvailabilityAccountsQuery();
  const churchId = useAuthStore((state) => state.churchSession?.churchId);
  const payment = usePayAccountReceivableMutation();
  const availableAccounts = accounts.filter((account) => account.active && account.churchId === churchId && isSameCurrency(account.symbol, currencySymbol));
  const selectedAccount = availableAccounts.find((account) => account.availabilityAccountId === accountId);
  const selectedInstallments = installments.filter((item) => selectedIds.includes(item.installmentId));
  const pendingTotal = selectedInstallments.reduce((sum, item) => sum + (item.amountPending ?? Math.max(0, item.amount - (item.amountPaid ?? 0))), 0);
  const precision = CurrencyFormatter.isFiatCurrency(currencySymbol) ? 2 : currencySymbol === 'g' ? 3 : 8;
  const total = Number(pendingTotal.toFixed(precision));
  const amount = editedAmount?.value ?? total;
  const amountDisplay = editedAmount?.display ?? (total ? CurrencyFormatter.formatInput(total.toFixed(precision).replace('.', ''), currencySymbol) : '');
  const validAmount = Number.isFinite(amount) && amount > 0 && amount <= total;
  const voucherRequired = Boolean(selectedAccount && selectedAccount.accountType !== 'CASH');
  const canSubmit = selectedInstallments.length > 0 && Boolean(selectedAccount) && validAmount && (!voucherRequired || Boolean(file)) && (!voucherRequired || !fileError) && !payment.isPending;
  const close = () => { if (!payment.isPending) onClose(); };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit || !selectedAccount) return;
    payment.mutate({ accountReceivableId: receivable.accountReceivableId, installments: selectedInstallments, availabilityAccountId: selectedAccount.availabilityAccountId, amount, file: voucherRequired ? file : undefined }, { onSuccess: onClose });
  };


  return (
    <Modal isOpen={isOpen} onClose={close} size="2xl">
      <Modal.Header
        title={receivable.debtor?.name || receivable.description}
        subtitle={tr.detailModalSubtitle}
        icon={<HandCoins className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
        onClose={close}
      />

      <Modal.Body className="space-y-4">
        {step === 'installments' && <>
        {/* General Information Card */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-slate-900 dark:text-white text-sm">
              {tr.generalInfo}
            </span>
            <div className="flex items-center gap-2">
              <Badge variant="purple" size="sm">
                {typeLabel}
              </Badge>
              <Badge variant={statusMeta.variant} size="sm">
                {statusMeta.label}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 block">{tr.createdAtLabel}</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {formatDateDDMMYYYY(receivable.createdAt)}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">{tr.updatedAtLabel}</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {formatDateDDMMYYYY(receivable.updatedAt || receivable.createdAt)}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">{tr.conceptLabel}</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {receivable.financialConcept?.name || '—'}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">{tr.createdByLabel}</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {receivable.createdBy || '—'}
              </span>
            </div>
          </div>

          {/* Financial Totals */}
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-200 dark:border-slate-700">
            <div>
              <span className="text-[10px] text-slate-400 block">{tr.totalAmountLabel}</span>
              <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-white text-sm">
                {formatMoney(receivable.amountTotal ?? 0)}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">{tr.paidAmountLabel}</span>
              <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400 text-sm">
                {formatMoney(receivable.amountPaid ?? 0)}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">{tr.pendingAmountLabel}</span>
              <span className="font-mono font-bold tabular-nums text-amber-700 dark:text-amber-400 text-sm">
                {formatMoney(receivable.amountPending ?? 0)}
              </span>
            </div>
          </div>

          <p className="text-slate-700 dark:text-slate-300 pt-2 text-xs border-t border-slate-200/60 dark:border-slate-700/60">
            <strong className="text-slate-900 dark:text-white">{tr.descriptionLabel}:</strong>{' '}
            {receivable.description}
          </p>
        </div>

        {/* Debtor Metadata Card */}
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#462371] dark:text-purple-300" />
              <span>{tr.debtorInfo}</span>
            </span>
            {debtorTypeLabel && (
              <Badge variant="outline" size="xs">
                {debtorTypeLabel}
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <IdCard className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block">{tr.dniLabel}</span>
                <span className="font-mono font-medium truncate block">
                  {receivable.debtor?.debtorDNI || '—'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block">{tr.phoneLabel}</span>
                <span className="font-mono font-medium truncate block">
                  {receivable.debtor?.phone || '—'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block">{tr.emailLabel}</span>
                <span className="font-medium truncate block">
                  {receivable.debtor?.email || '—'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Installments Schedule */}
        <div className="space-y-2">
          <h4 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#462371] dark:text-purple-300" />
            <span>
              {tr.installmentsTitle} ({installments.length})
            </span>
          </h4>

          {installments.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900">
              <EmptyState
                icon={<Calendar className="w-6 h-6" />}
                title={tr.noInstallments}
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <tr>
                      <TableHead>{tr.selectInstallment}</TableHead>
                      <TableHead>{tr.colInstallmentNum}</TableHead>
                      <TableHead>{tr.colDueDate}</TableHead>
                      <TableHead align="right">{tr.totalAmountLabel}</TableHead>
                      <TableHead align="right">{tr.colPaid}</TableHead>
                      <TableHead align="right">{tr.colPending}</TableHead>
                      <TableHead>{tr.colPaymentDate}</TableHead>
                      <TableHead align="center">{tr.colStatus}</TableHead>
                    </tr>
                  </TableHeader>
                  <TableBody>
                    {installments.map((inst, index) => {
                      const instStatus = getReceivableStatusMeta(inst.status, tr);
                      const isPaid = inst.status?.toUpperCase() === 'PAID';
                      const isPayable = ['PENDING', 'PARTIAL_PAYMENT'].includes(inst.status?.toUpperCase());
                      const instPaid = inst.amountPaid ?? (isPaid ? inst.amount : 0);
                      const instPending =
                        inst.amountPending ?? (isPaid ? 0 : Math.max(0, inst.amount - instPaid));

                      return (
                        <TableRow key={inst.installmentId}>
                          <TableCell>
                            <Checkbox aria-label={`${tr.selectInstallment} ${index + 1}`} checked={selectedIds.includes(inst.installmentId)} disabled={!isPayable || instPending <= 0 || payment.isPending} onChange={(event) => {
                              setSelectedIds((ids) => event.target.checked ? [...ids, inst.installmentId] : ids.filter((id) => id !== inst.installmentId));
                              setEditedAmount(null);
                            }} />
                          </TableCell>
                          <TableCell className="font-mono font-bold text-slate-700 dark:text-slate-300">
                            #{index + 1}
                          </TableCell>
                          <TableCell nowrap className="font-mono text-slate-700 dark:text-slate-300">
                            {formatDateDDMMYYYY(inst.dueDate)}
                          </TableCell>
                          <TableCell align="right" nowrap className="font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                            {formatMoney(inst.amount ?? 0)}
                          </TableCell>
                          <TableCell align="right" nowrap className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                            {formatMoney(instPaid)}
                          </TableCell>
                          <TableCell align="right" nowrap className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                            {formatMoney(instPending)}
                          </TableCell>
                          <TableCell nowrap className="font-mono text-slate-500 dark:text-slate-400">
                            {inst.paymentDate ? formatDateDDMMYYYY(inst.paymentDate) : '—'}
                          </TableCell>
                          <TableCell align="center" nowrap>
                            <Badge variant={instStatus.variant} size="xs">
                              {instStatus.label}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </div>
        </>}
        {step === 'payment' && <form id="receivable-payment-form" onSubmit={submit} className="space-y-3">
          <p className="text-xs text-slate-600 dark:text-slate-300">{tr.selectedPending}: <strong className="font-mono tabular-nums">{formatMoney(total)}</strong></p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormField label={tr.paymentAccount} htmlFor="receivable-payment-account" required hint={!accountsLoading && availableAccounts.length === 0 ? tr.noPaymentAccounts : undefined}>
              <Select id="receivable-payment-account" value={accountId} leftIcon={<Building2 className="w-4 h-4 text-[#462371] dark:text-purple-300" />} disabled={payment.isPending || accountsLoading} onChange={(event) => setAccountId(event.target.value)}>
                <option value="">{tr.selectPaymentAccount}</option>
                {availableAccounts.map((account) => <option key={account.availabilityAccountId} value={account.availabilityAccountId}>{account.accountName} ({account.symbol})</option>)}
              </Select>
            </FormField>
            <FormField label={tr.paymentAmount} htmlFor="receivable-payment-amount" required error={editedAmount && !validAmount ? tr.invalidPaymentAmount : undefined}>
              <MoneyInput id="receivable-payment-amount" value={amountDisplay} currencySymbol={currencySymbol} disabled={payment.isPending} onChange={(display, value) => setEditedAmount({ display, value })} />
            </FormField>
          </div>
          {voucherRequired && <VoucherUpload file={file} onSelect={selectFile} onRemove={() => { setFile(undefined); setFileError(''); }} disabled={payment.isPending} required error={fileError || (!file ? tr.voucherRequired : undefined)} />}
          {payment.isError && <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">{payment.error instanceof Error ? payment.error.message : tr.paymentError}</p>}
        </form>}
      </Modal.Body>

      <Modal.Footer>
        {step === 'installments' ? (
          <>
            <Button variant="outline" size="md" onClick={close}>{t.common.close}</Button>
            {selectedIds.length > 0 && <Button variant="primary" size="md" onClick={() => setStep('payment')}>{tr.registerPayment}</Button>}
          </>
        ) : (
          <>
            <Button variant="outline" size="md" onClick={() => setStep('installments')} disabled={payment.isPending}>{tr.backToInstallments}</Button>
            <Button variant="primary" size="md" type="submit" form="receivable-payment-form" disabled={!canSubmit} isLoading={payment.isPending}>{tr.confirmPayment}</Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
};
