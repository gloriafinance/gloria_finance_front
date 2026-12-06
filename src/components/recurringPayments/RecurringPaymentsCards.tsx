import React from 'react';
import {
  CalendarClock,
  Copy,
  Pencil,
  Power,
  PowerOff,
  SearchX,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { formatCurrency } from '../../lib/formatters';
import { ApiRecurringPayment } from '../../services/recurringPaymentApiService';
import { Badge, Button, EmptyState } from '../ui';

interface RecurringPaymentsCardsProps {
  items: ApiRecurringPayment[];
  isLoading: boolean;
  hasActiveFilters: boolean;
  conceptsById: Map<string, string>;
  costCentersById: Map<string, string>;
  currencySymbol: string;
  locale: string;
  isTogglingId: string | null;
  onEdit: (item: ApiRecurringPayment) => void;
  onToggleStatus: (item: ApiRecurringPayment) => void;
  onCopyPix: (item: ApiRecurringPayment) => void;
  onClearFilters: () => void;
  pagination?: React.ReactNode;
}

const UNKNOWN_LABEL = '—';
const SKELETON_KEYS = ['a', 'b', 'c', 'd', 'e', 'f'];

export const RecurringPaymentsCards: React.FC<RecurringPaymentsCardsProps> = ({
  items,
  isLoading,
  hasActiveFilters,
  conceptsById,
  costCentersById,
  currencySymbol,
  locale,
  isTogglingId,
  onEdit,
  onToggleStatus,
  onCopyPix,
  onClearFilters,
  pagination,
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
              <div className="h-5 w-16 bg-slate-100 dark:bg-slate-800 rounded-full" />
            </div>
            <div className="h-3 w-48 bg-slate-100 dark:bg-slate-800 rounded-md" />
            <div className="h-8 w-28 bg-slate-100 dark:bg-slate-800 rounded-md" />
            <div className="h-9 w-full bg-slate-100 dark:bg-slate-800 rounded-xl" />
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <EmptyState
          icon={<SearchX className="w-7 h-7" />}
          title={tr.noResultsTitle}
          description={tr.noResultsDescription}
          action={
            hasActiveFilters ? (
              <Button variant="outline" size="sm" onClick={onClearFilters}>
                {tr.clearFilters}
              </Button>
            ) : undefined
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map((item) => {
          const conceptName =
            conceptsById.get(item.financialConceptId) || UNKNOWN_LABEL;
          const costCenterName =
            costCentersById.get(item.costCenterId) || UNKNOWN_LABEL;
          const isBusy = isTogglingId === item.recurringPaymentId;
          const isActive = item.status === 'ACTIVE';
          const hasPix = Boolean(item.pixDestination?.pixKey);

          return (
            <article
              key={item.recurringPaymentId}
              className={`bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-2xs hover:shadow-md hover:border-[#462371]/25 dark:hover:border-purple-500/30 transition-all flex flex-col justify-between gap-4 font-sans ${
                isActive ? '' : 'opacity-75'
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
                      {hasPix && (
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
                    variant={isActive ? 'success' : 'neutral'}
                    size="sm"
                    className="shrink-0"
                  >
                    {isActive ? tr.statusActive : tr.statusInactive}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      {t.common.amount}
                    </span>
                    {item.type === 'FIXED' ? (
                      <span className="block text-base font-black font-mono tabular-nums text-slate-900 dark:text-white truncate mt-0.5">
                        {formatCurrency(
                          item.amount ?? 0,
                          currencySymbol,
                          locale
                        )}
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
                      {tr.dayPrefix} {item.dayOfMonth}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap">
                <Badge
                  variant={item.type === 'FIXED' ? 'info' : 'purple'}
                  size="xs"
                >
                  {item.type === 'FIXED' ? tr.typeFixed : tr.typeVariable}
                </Badge>

                <div className="flex items-center gap-1.5 flex-wrap justify-end">
                  <Button
                    variant="outline"
                    size="xs"
                    icon={<Pencil className="w-3 h-3" />}
                    onClick={() => onEdit(item)}
                    disabled={isBusy}
                  >
                    {tr.edit}
                  </Button>

                  <Button
                    variant={isActive ? 'outline' : 'success'}
                    size="xs"
                    icon={
                      isActive ? (
                        <PowerOff className="w-3 h-3" />
                      ) : (
                        <Power className="w-3 h-3" />
                      )
                    }
                    isLoading={isBusy}
                    onClick={() => onToggleStatus(item)}
                    title={isActive ? tr.deactivate : tr.activate}
                  >
                    {isActive ? tr.deactivate : tr.activate}
                  </Button>

                  {hasPix && (
                    <Button
                      variant="ghost"
                      size="xs"
                      icon={<Copy className="w-3.5 h-3.5" />}
                      onClick={() => onCopyPix(item)}
                      disabled={isBusy}
                      title={tr.copyPix}
                    >
                      {tr.copyPix}
                    </Button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {pagination && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          {pagination}
        </div>
      )}
    </div>
  );
};
