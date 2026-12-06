import React from 'react';
import { useTranslation } from '../../i18n/useTranslation';
import { formatCurrency } from '../../lib/formatters';
import { ApiRecurringPaymentCompetence } from '../../services/recurringPaymentApiService';
import { Badge } from '../ui';
import { competenceLabel, dueDateLabel } from './recurringPaymentMonth';
import {
  effectiveAmount,
  monthStatusMeta,
} from './recurringPaymentStatus';

interface RecurringPaymentContextSummaryProps {
  item: ApiRecurringPaymentCompetence;
  currencySymbol: string;
  locale: string;
  accountName?: string;
  paymentMethod?: string;
}

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({
  label,
  value,
}) => (
  <div className="flex items-start justify-between gap-3 text-xs">
    <span className="text-slate-500 dark:text-slate-400">{label}</span>
    <span className="text-right font-semibold text-slate-900 dark:text-slate-100">
      {value}
    </span>
  </div>
);

export const RecurringPaymentContextSummary: React.FC<
  RecurringPaymentContextSummaryProps
> = ({ item, currencySymbol, locale, accountName, paymentMethod }) => {
  const { t, currentLang } = useTranslation();
  const tr = t.recurringPayments;
  const status = monthStatusMeta(item.competenceStatus, tr);
  const amount = effectiveAmount(item);

  return (
    <aside className="rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-4 lg:sticky lg:top-0">
      <div className="space-y-1.5">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {tr.monthDetailCommitment}
        </p>
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-black text-slate-900 dark:text-white leading-snug">
            {item.name}
          </p>
          <Badge variant={status.variant} size="xs">
            {status.label}
          </Badge>
        </div>
      </div>

      <div className="space-y-2.5">
        <Row
          label={tr.monthDetailPeriod}
          value={competenceLabel(item.competence, currentLang)}
        />
        <Row
          label={tr.dueDay}
          value={dueDateLabel(item.competence, item.dayOfMonth)}
        />
        <Row
          label={t.common.amount}
          value={
            <span className="font-mono tabular-nums">
              {amount !== undefined
                ? formatCurrency(amount, currencySymbol, locale)
                : tr.monthDetailNoAmount}
            </span>
          }
        />
        <Row
          label={tr.typeLabel}
          value={
            item.type === 'FIXED' ? tr.typeFixed : tr.typeVariable
          }
        />
      </div>

      {(accountName || paymentMethod) && (
        <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700/80 space-y-2.5">
          {accountName && (
            <Row label={tr.monthDetailAccount} value={accountName} />
          )}
          {paymentMethod && (
            <Row label={tr.monthDetailMethod} value={paymentMethod} />
          )}
        </div>
      )}
    </aside>
  );
};
