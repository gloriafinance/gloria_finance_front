import React from 'react';
import {
  CalendarClock,
  Info,
  RefreshCw,
  Wallet,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { formatCurrency } from '../../lib/formatters';
import {
  ApiRecurringPaymentCompetence,
} from '../../services/recurringPaymentApiService';
import { Badge, Button } from '../ui';
import { dueDateLabel } from './recurringPaymentMonth';
import {
  canExecuteStatus,
  canRetryStatus,
  effectiveAmount,
  isBlockedStatus,
  isPaidStatus,
  isProcessingStatus,
  monthStatusMeta,
} from './recurringPaymentStatus';

interface RecurringPaymentMonthCardsProps {
  items: ApiRecurringPaymentCompetence[];
  isLoading: boolean;
  hasPaymentAccounts: boolean;
  manualProcessingId: string | null;
  conceptsById: Map<string, string>;
  costCentersById: Map<string, string>;
  currencySymbol: string;
  locale: string;
  refreshingId: string | null;
  onPay: (item: ApiRecurringPaymentCompetence) => void;
  onRetry: (item: ApiRecurringPaymentCompetence) => void;
  onRefreshStatus: (item: ApiRecurringPaymentCompetence) => void;
  onDetails: (item: ApiRecurringPaymentCompetence) => void;
}

const UNKNOWN_LABEL = '—';
const SKELETON_KEYS = ['a', 'b', 'c', 'd', 'e', 'f'];

export const RecurringPaymentMonthCards: React.FC<
  RecurringPaymentMonthCardsProps
> = ({
  items,
  isLoading,
  hasPaymentAccounts,
  manualProcessingId,
  conceptsById,
  costCentersById,
  currencySymbol,
  locale,
  refreshingId,
  onPay,
  onRetry,
  onRefreshStatus,
  onDetails,
}) => {
  const { t } = useTranslation();
  const tr = t.recurringPayments;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {SKELETON_KEYS.map((key) => (
          <div
            key={key}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-2xs animate-pulse space-y-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="h-4 w-32 bg-slate-100 dark:bg-slate-800 rounded-md" />
              <div className="h-5 w-20 bg-slate-100 dark:bg-slate-800 rounded-full" />
            </div>
            <div className="h-3 w-48 bg-slate-100 dark:bg-slate-800 rounded-md" />
            <div className="h-8 w-28 bg-slate-100 dark:bg-slate-800 rounded-md" />
            <div className="h-9 w-full bg-slate-100 dark:bg-slate-800 rounded-xl" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {items.map((item) => {
        const conceptName =
          conceptsById.get(item.financialConceptId) || UNKNOWN_LABEL;
        const costCenterName =
          costCentersById.get(item.costCenterId) || UNKNOWN_LABEL;
        const meta = monthStatusMeta(item.competenceStatus, tr);
        const amount = effectiveAmount(item);
        const isRefreshing = refreshingId === item.recurringPaymentId;
        const isManualProcessing =
          manualProcessingId === item.recurringPaymentId;
        const canPay =
          canExecuteStatus(item.competenceStatus) && hasPaymentAccounts;
        const canRetry =
          canRetryStatus(item.competenceStatus) && hasPaymentAccounts;
        const canRefresh =
          isProcessingStatus(item.competenceStatus) ||
          isBlockedStatus(item.competenceStatus);
        const isPaid = isPaidStatus(item.competenceStatus);
        const paidButInactive =
          isPaid && item.status === 'INACTIVE';

        return (
          <article
            key={`${item.recurringPaymentId}-${item.competence}`}
            className={`bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-2xs hover:shadow-md hover:border-[#462371]/25 dark:hover:border-purple-500/30 transition-all flex flex-col justify-between gap-4 font-sans ${
              item.competenceStatus === 'INACTIVE' || item.competenceStatus === 'PAID'
                ? 'opacity-90'
                : ''
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3
                      className="text-sm font-black text-slate-900 dark:text-white truncate"
                      title={item.name}
                    >
                      {item.name}
                    </h3>
                    {item.pixDestination && (
                      <Badge variant="purple" size="xs">
                        PIX
                      </Badge>
                    )}
                  </div>
                  <p
                    className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate"
                    title={`${conceptName} · ${costCenterName}`}
                  >
                    {conceptName} · {costCenterName}
                  </p>
                </div>

                <Badge
                  variant={meta.variant}
                  size="sm"
                  className="shrink-0"
                >
                  {meta.label}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {t.common.amount}
                  </span>
                  {amount !== undefined ? (
                    <span className="block text-base font-black font-mono tabular-nums text-slate-900 dark:text-white truncate mt-0.5">
                      {formatCurrency(amount, currencySymbol, locale)}
                    </span>
                  ) : (
                    <span className="block text-xs font-semibold italic text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {tr.variableAmount}
                    </span>
                  )}
                </div>

                <div className="min-w-0 text-right">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {tr.dueDay}
                  </span>
                  <span className="flex items-center justify-end gap-1.5 text-xs font-bold font-mono text-slate-700 dark:text-slate-300 mt-0.5">
                    <CalendarClock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                    {dueDateLabel(item.competence, item.dayOfMonth)}
                  </span>
                </div>
              </div>

              {paidButInactive && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {tr.monthDetailPaidInactive}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap">
              <Badge
                variant={item.type === 'FIXED' ? 'info' : 'purple'}
                size="xs"
              >
                {item.type === 'FIXED' ? tr.typeFixed : tr.typeVariable}
              </Badge>

              <div className="flex items-center gap-1.5 flex-wrap justify-end">
                {canPay && (
                  <Button
                    variant="success"
                    size="xs"
                    icon={<Wallet className="w-3 h-3" />}
                    isLoading={isManualProcessing}
                    disabled={isManualProcessing}
                    onClick={() => onPay(item)}
                  >
                    {isManualProcessing
                      ? tr.manual.processingShort
                      : tr.monthPayAction}
                  </Button>
                )}

                {canRetry && (
                  <Button
                    variant="success"
                    size="xs"
                    icon={<RefreshCw className="w-3 h-3" />}
                    onClick={() => onRetry(item)}
                  >
                    {tr.monthRetryAction}
                  </Button>
                )}

                {canRefresh && (
                  <Button
                    variant="outline"
                    size="xs"
                    icon={<RefreshCw className="w-3 h-3" />}
                    isLoading={isRefreshing}
                    onClick={() => onRefreshStatus(item)}
                  >
                    {tr.monthRefreshStatusAction}
                  </Button>
                )}

                {!hasPaymentAccounts &&
                  canExecuteStatus(item.competenceStatus) && (
                    <Badge variant="neutral" size="xs">
                      {tr.monthNoAccountBadge}
                    </Badge>
                  )}

                <Button
                  variant="ghost"
                  size="xs"
                  icon={<Info className="w-3 h-3" />}
                  onClick={() => onDetails(item)}
                  title={tr.monthDetailsAction}
                >
                  {tr.monthDetailsAction}
                </Button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};
