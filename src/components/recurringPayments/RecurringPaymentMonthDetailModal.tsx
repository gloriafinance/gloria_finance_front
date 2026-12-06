import React, { useState } from 'react';
import { CalendarClock, Trash2 } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { formatCurrency, formatDateDDMMYYYY } from '../../lib/formatters';
import { ApiRecurringPaymentCompetence } from '../../services/recurringPaymentApiService';
import { useCancelFinancialRecordMutation } from '../../hooks/useFinancialRecordsApiQueries';
import { Badge, Button, ConfirmDialog, Modal } from '../ui';
import { competenceLabel, dueDateLabel } from './recurringPaymentMonth';
import {
  effectiveAmount,
  methodLabel,
  monthStatusMeta,
} from './recurringPaymentStatus';

interface RecurringPaymentMonthDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ApiRecurringPaymentCompetence;
  accountName?: string;
  currencySymbol: string;
  locale: string;
  onCanceled?: () => void;
}

const DetailField: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <div className="space-y-1 min-w-0">
    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
      {label}
    </span>
    <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 break-words">
      {children}
    </div>
  </div>
);

export const RecurringPaymentMonthDetailModal: React.FC<
  RecurringPaymentMonthDetailModalProps
> = ({
  isOpen,
  onClose,
  item,
  accountName,
  currencySymbol,
  locale,
  onCanceled,
}) => {
  const { t, currentLang } = useTranslation();
  const tr = t.recurringPayments;
  const cancelMutation = useCancelFinancialRecordMutation();
  const [showCancel, setShowCancel] = useState(false);
  const [cancelError, setCancelError] = useState<string | null>(null);
  const meta = monthStatusMeta(item.competenceStatus, tr);
  const amount = effectiveAmount(item);
  const paymentDate =
    item.settlement?.date || item.currentPayment?.paymentDate || undefined;
  const method = item.currentPayment?.paymentMethod;
  const settlementStatus = item.settlement?.status;
  const methodText =
    settlementStatus === 'CLEARED'
      ? tr.monthMethodManual
      : method
        ? methodLabel(method, tr)
        : undefined;
  const canCancelManual =
    settlementStatus === 'CLEARED' &&
    Boolean(item.settlement?.financialRecordId);

  const settlementLabel =
    settlementStatus === 'RECONCILED'
      ? tr.monthSettlementReconciled
      : settlementStatus === 'CLEARED'
        ? tr.monthSettlementManual
        : settlementStatus
          ? tr.monthSettlementUnknown
          : undefined;

  const handleCancel = async () => {
    const financialRecordId = item.settlement?.financialRecordId;
    if (!financialRecordId) return;

    setCancelError(null);
    try {
      await cancelMutation.mutateAsync(financialRecordId);
      setShowCancel(false);
      onCanceled?.();
      onClose();
    } catch {
      setCancelError(tr.manual.cancelRecordError);
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <Modal.Header
        title={item.name}
        subtitle={competenceLabel(item.competence, currentLang)}
        icon={<CalendarClock className="w-5 h-5" />}
        onClose={onClose}
      />

      <Modal.Body>
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DetailField label={t.common.status}>
              <Badge variant={meta.variant} size="sm">
                {meta.label}
              </Badge>
            </DetailField>
            <DetailField label={tr.monthDetailPeriod}>
              {competenceLabel(item.competence, currentLang)}
            </DetailField>
            <DetailField label={tr.dueDay}>
              {dueDateLabel(item.competence, item.dayOfMonth)}
            </DetailField>
            <DetailField label={t.common.amount}>
              {amount !== undefined
                ? formatCurrency(amount, currencySymbol, locale)
                : tr.monthDetailNoAmount}
            </DetailField>
            <DetailField label={tr.monthDetailMethod}>
              {methodText || '—'}
            </DetailField>
            <DetailField label={tr.monthDetailAccount}>
              {accountName || '—'}
            </DetailField>
            <DetailField label={tr.monthDetailPaymentDate}>
              {paymentDate ? formatDateDDMMYYYY(paymentDate) : '—'}
            </DetailField>

            {settlementLabel && (
              <DetailField label={tr.monthDetailSettlement}>
                {settlementLabel}
              </DetailField>
            )}
          </div>

          {item.competenceStatus === 'PROCESSING' && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {tr.monthDetailProcessing}
            </p>
          )}
          {item.competenceStatus === 'BLOCKED' && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {tr.monthDetailBlocked}
            </p>
          )}
          {item.competenceStatus === 'FAILED' && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {tr.monthDetailFailed}
            </p>
          )}
          {item.competenceStatus === 'PAID' && item.status === 'INACTIVE' && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {tr.monthDetailPaidInactive}
            </p>
          )}
        </div>
      </Modal.Body>

      <Modal.Footer>
        {canCancelManual && (
          <Button
            type="button"
            variant="danger"
            size="md"
            icon={<Trash2 className="w-4 h-4" />}
            disabled={cancelMutation.isPending}
            onClick={() => {
              setCancelError(null);
              setShowCancel(true);
            }}
          >
            {tr.manual.cancelRecordAction}
          </Button>
        )}
        <Button type="button" variant="outline" size="md" onClick={onClose}>
          {t.common.close}
        </Button>
      </Modal.Footer>
      </Modal>

      <ConfirmDialog
        isOpen={showCancel}
        onClose={() => {
          if (cancelMutation.isPending) return;
          setShowCancel(false);
          setCancelError(null);
        }}
        onConfirm={handleCancel}
        title={tr.manual.cancelRecordTitle}
        description={tr.manual.cancelRecordDescription}
        confirmText={tr.manual.cancelRecordConfirm}
        cancelText={tr.manual.cancelRecordCancel}
        variant="danger"
        isLoading={cancelMutation.isPending}
      >
        {cancelError && (
          <p
            role="alert"
            className="mb-3 text-xs font-semibold text-rose-600 dark:text-rose-400"
          >
            {cancelError}
          </p>
        )}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs space-y-1">
          <p className="font-bold text-slate-900 dark:text-white truncate">
            {item.name}
          </p>
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[11px] font-mono">
            <span>{paymentDate ? formatDateDDMMYYYY(paymentDate) : '—'}</span>
            <span className="font-bold text-slate-900 dark:text-white">
              {amount !== undefined
                ? formatCurrency(amount, currencySymbol, locale)
                : '—'}
            </span>
          </div>
        </div>
      </ConfirmDialog>
    </>
  );
};
