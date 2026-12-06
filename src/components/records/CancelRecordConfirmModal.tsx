import React from 'react';
import { FinancialRecord } from '../../types/gloria';
import { useTranslation } from '../../i18n/useTranslation';
import { CurrencyFormatter } from '../../lib/formatters';
import { ConfirmDialog } from '../ui';

interface CancelRecordConfirmModalProps {
  record: FinancialRecord | null;
  isCanceling?: boolean;
  error?: string | null;
  onConfirm: (recordId: string) => void | Promise<any>;
  onClose: () => void;
}

export const CancelRecordConfirmModal: React.FC<CancelRecordConfirmModalProps> = ({
  record,
  isCanceling = false,
  error,
  onConfirm,
  onClose,
}) => {
  const { t, currentLang } = useTranslation();
  if (!record) return null;

  CurrencyFormatter.updateLocale(currentLang);

  return (
    <ConfirmDialog
      isOpen={Boolean(record)}
      onClose={onClose}
      onConfirm={() => onConfirm(record.id)}
      title={t.records.cancelModal.title}
      description={t.records.cancelModal.description}
      confirmText={isCanceling ? t.records.cancelModal.canceling : t.records.cancelModal.confirm}
      cancelText={t.records.cancelModal.cancel}
      variant="danger"
      isLoading={isCanceling}
    >
      {error && <p role="alert" className="mb-3 text-xs font-semibold text-rose-600 dark:text-rose-400">{error}</p>}
      {/* Record Summary */}
      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs space-y-1">
        <p className="font-bold text-slate-900 dark:text-white truncate">
          {record.concept}
        </p>
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[11px] font-mono">
          <span>{record.date}</span>
          <span className="font-bold text-slate-900 dark:text-white">
            {CurrencyFormatter.formatCurrency(record.amount, record.accountSymbol)}
          </span>
        </div>
      </div>
    </ConfirmDialog>
  );
};
