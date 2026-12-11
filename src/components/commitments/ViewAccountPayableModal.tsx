import React from 'react';
import {
  Building2,
  Calendar,
  CheckCircle,
  FileText,
  IdCard,
  Mail,
  Phone,
  Receipt,
} from 'lucide-react';
import { ApiAccountPayableItem } from '../../services/accountPayableApiService';
import {
  formatCurrency,
  formatDateDDMMYYYY,
  resolveCurrencySymbol,
} from '../../lib/formatters';
import { useTranslation } from '../../i18n/useTranslation';
import {
  Badge,
  Button,
  EmptyState,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui';
import {
  getPayableDocumentTypeLabel,
  getPayableStatusMeta,
  hasPayablePendingInstallments,
  isInstallmentOverdue,
  isPayableOverdue,
} from './payableFormatters';

interface ViewAccountPayableModalProps {
  isOpen: boolean;
  onClose: () => void;
  payable: ApiAccountPayableItem;
  fallbackCurrency: string;
  locale: string;
  onOpenPayment?: (payable: ApiAccountPayableItem) => void;
}

export const ViewAccountPayableModal: React.FC<ViewAccountPayableModalProps> = ({
  isOpen,
  onClose,
  payable,
  fallbackCurrency,
  locale,
  onOpenPayment,
}) => {
  const { t } = useTranslation();
  const tp = t.commitments.payables;

  const currencySymbol = resolveCurrencySymbol(
    payable.symbol || fallbackCurrency
  );
  const formatMoney = (amount: number) =>
    formatCurrency(amount, currencySymbol, locale);

  const overdue = isPayableOverdue(payable);
  const statusMeta = getPayableStatusMeta(payable.status, overdue, tp);
  const documentType = getPayableDocumentTypeLabel(
    payable.taxDocument?.type,
    tp
  );
  const installments = payable.installments || [];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <Modal.Header
        title={payable.supplier?.name || payable.description}
        subtitle={tp.detailModalSubtitle}
        icon={<Receipt className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
        onClose={onClose}
      />

      <Modal.Body className="space-y-4">
        {/* General Information Card */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-slate-900 dark:text-white text-sm">
              {tp.generalInfo}
            </span>
            <div className="flex items-center gap-2">
              <Badge variant="outline" size="sm">
                {documentType}
              </Badge>
              <Badge variant={statusMeta.variant} size="sm">
                {statusMeta.label}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 block">
                {tp.createdAtLabel}
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {formatDateDDMMYYYY(payable.createdAt)}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">
                {tp.updatedAtLabel}
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {formatDateDDMMYYYY(payable.updatedAt || payable.createdAt)}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">
                {tp.conceptLabel}
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {payable.financialConcept?.name || '—'}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">
                {tp.createdByLabel}
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {payable.createdBy || '—'}
              </span>
            </div>
          </div>

          {/* Financial Totals */}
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

          <p className="text-slate-700 dark:text-slate-300 pt-2 text-xs border-t border-slate-200/60 dark:border-slate-700/60">
            <strong className="text-slate-900 dark:text-white">
              {tp.descriptionLabel}:
            </strong>{' '}
            {payable.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 block">
                {tp.costCenterLabel}
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {payable.costCenterName || payable.costCenterId || '—'}
              </span>
            </div>

            {payable.taxDocument?.number && (
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#462371] dark:text-purple-400 shrink-0" />
                <div className="min-w-0">
                  <span className="font-bold text-slate-800 dark:text-slate-200 block truncate">
                    {tp.taxDocumentInfo}: {documentType} {payable.taxDocument.number}
                  </span>
                  <span className="text-[10px] text-slate-400 block">
                    {tp.taxDocumentDate}:{' '}
                    {formatDateDDMMYYYY(
                      payable.taxDocument.date || payable.taxDocument.issueDate
                    )}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Supplier Metadata Card */}
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#462371] dark:text-purple-300" />
              <span>{tp.supplierInfo}</span>
            </span>
            {payable.supplier?.type && (
              <Badge variant="outline" size="xs">
                {payable.supplier.type}
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs pt-1">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block">
                  {tp.supplierName}
                </span>
                <span className="font-medium truncate block">
                  {payable.supplier?.name || '—'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <IdCard className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block">
                  {tp.supplierDni}
                </span>
                <span className="font-mono font-medium truncate block">
                  {payable.supplier?.dni || '—'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block">
                  {tp.supplierPhone}
                </span>
                <span className="font-mono font-medium truncate block">
                  {payable.supplier?.phone || '—'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 block">
                  {tp.supplierEmail}
                </span>
                <span className="font-medium truncate block">
                  {payable.supplier?.email || '—'}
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
              {tp.installmentsTitle} ({installments.length})
            </span>
          </h4>

          {installments.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900">
              <EmptyState
                icon={<Calendar className="w-6 h-6" />}
                title={tp.noInstallments}
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <tr>
                      <TableHead>{tp.colInstallmentNum}</TableHead>
                      <TableHead>{tp.colDueDate}</TableHead>
                      <TableHead align="right">{tp.totalAmountLabel}</TableHead>
                      <TableHead align="right">{tp.colPaid}</TableHead>
                      <TableHead align="right">{tp.colPending}</TableHead>
                      <TableHead>{tp.colPaymentDate}</TableHead>
                      <TableHead align="center">{tp.colStatus}</TableHead>
                    </tr>
                  </TableHeader>
                  <TableBody>
                    {installments.map((installment, index) => {
                      const isPaid =
                        installment.status?.toUpperCase() === 'PAID';
                      const installmentOverdue = isInstallmentOverdue(installment);
                      const installmentStatus = getPayableStatusMeta(
                        isPaid ? 'PAID' : installment.status,
                        installmentOverdue,
                        tp
                      );
                      const amountPaid =
                        installment.amountPaid ??
                        (isPaid ? installment.amount : 0);
                      const amountPending =
                        installment.amountPending ??
                        (isPaid
                          ? 0
                          : Math.max(0, installment.amount - amountPaid));

                      return (
                        <TableRow key={installment.installmentId}>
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
                            className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400"
                          >
                            {formatMoney(amountPaid)}
                          </TableCell>
                          <TableCell
                            align="right"
                            nowrap
                            className="font-mono font-semibold tabular-nums text-amber-700 dark:text-amber-400"
                          >
                            {formatMoney(amountPending)}
                          </TableCell>
                          <TableCell
                            nowrap
                            className="font-mono text-slate-500 dark:text-slate-400"
                          >
                            {installment.paymentDate
                              ? formatDateDDMMYYYY(installment.paymentDate)
                              : '—'}
                          </TableCell>
                          <TableCell align="center" nowrap>
                            <Badge
                              variant={installmentStatus.variant}
                              size="xs"
                            >
                              {installmentStatus.label}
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
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline" size="md" onClick={onClose}>
          {t.common.close}
        </Button>

        {onOpenPayment && hasPayablePendingInstallments(payable) && (
          <Button
            variant="primary"
            size="md"
            icon={<CheckCircle className="w-4 h-4" />}
            onClick={() => onOpenPayment(payable)}
          >
            {t.commitments.payables.payButton}
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
};
