import React from 'react';
import { AlertTriangle, Plus, Repeat } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { ApiRecurringPayment } from '../../services/recurringPaymentApiService';
import { Button, EmptyState, PageHeader, Pagination } from '../ui';
import { RecurringPaymentsFilters } from './RecurringPaymentsFilters';
import { RecurringPaymentsSummary } from './RecurringPaymentsSummary';
import { RecurringPaymentsCards } from './RecurringPaymentsCards';
import { RecurringPaymentsTabs } from './RecurringPaymentsTabs';
import { RecurringPaymentsFiltersState } from './recurringPaymentUtils';

interface RecurringPaymentsViewProps {
  items: ApiRecurringPayment[];
  totalAll: number;
  totalFiltered: number;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
  filters: RecurringPaymentsFiltersState;
  onFiltersChange: (partial: Partial<RecurringPaymentsFiltersState>) => void;
  onClearFilters: () => void;
  summary: {
    total: number;
    active: number;
    inactive: number;
    fixedMonthly: number;
  };
  currencySymbol: string;
  locale: string;
  conceptsById: Map<string, string>;
  costCentersById: Map<string, string>;
  page: number;
  perPage: number;
  onPageChange: (page: number) => void;
  onPerPageChange: (perPage: number) => void;
  onNew: () => void;
  onEdit: (item: ApiRecurringPayment) => void;
  onToggleStatus: (item: ApiRecurringPayment) => void;
  onCopyPix: (item: ApiRecurringPayment) => void;
  isTogglingId: string | null;
}

export const RecurringPaymentsView: React.FC<RecurringPaymentsViewProps> = ({
  items,
  totalAll,
  totalFiltered,
  isLoading,
  isFetching,
  isError,
  errorMessage,
  onRetry,
  filters,
  onFiltersChange,
  onClearFilters,
  summary,
  currencySymbol,
  locale,
  conceptsById,
  costCentersById,
  page,
  perPage,
  onPageChange,
  onPerPageChange,
  onNew,
  onEdit,
  onToggleStatus,
  onCopyPix,
  isTogglingId,
}) => {
  const { t } = useTranslation();
  const tr = t.recurringPayments;

  const hasActiveFilters =
    Boolean(filters.search.trim()) ||
    filters.status !== 'ALL' ||
    filters.type !== 'ALL';

  const totalPages = Math.max(1, Math.ceil(totalFiltered / perPage));

  return (
    <div className="space-y-6 font-sans">
      <PageHeader
        eyebrow={tr.eyebrow}
        title={tr.title}
        subtitle={tr.subtitle}
        count={isLoading ? undefined : totalAll}
        icon={<Repeat className="w-5 h-5" />}
        actions={
          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4" />}
            onClick={onNew}
          >
            {tr.newPayment}
          </Button>
        }
      />

      <RecurringPaymentsTabs active="configuration" />

      {isError && !isLoading ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-200/80 dark:border-rose-900/60 shadow-2xs">
          <EmptyState
            icon={<AlertTriangle className="w-7 h-7 text-rose-500" />}
            title={tr.errorTitle}
            description={errorMessage || tr.errorDescription}
            action={
              <Button
                variant="primary"
                size="sm"
                onClick={onRetry}
              >
                {tr.retry}
              </Button>
            }
          />
        </div>
      ) : !isLoading && totalAll === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <EmptyState
            icon={<Repeat className="w-7 h-7" />}
            title={tr.emptyTitle}
            description={tr.emptyDescription}
            action={
              <Button
                variant="primary"
                size="md"
                icon={<Plus className="w-4 h-4" />}
                onClick={onNew}
              >
                {tr.emptyCta}
              </Button>
            }
          />
        </div>
      ) : (
        <>
          <RecurringPaymentsSummary
            total={summary.total}
            active={summary.active}
            inactive={summary.inactive}
            fixedMonthly={summary.fixedMonthly}
            currencySymbol={currencySymbol}
            locale={locale}
            isLoading={isLoading}
          />

          <RecurringPaymentsFilters
            filters={filters}
            onFiltersChange={onFiltersChange}
            onClearFilters={onClearFilters}
            onRefresh={onRetry}
            isFetching={isFetching}
          />

          <RecurringPaymentsCards
            items={items}
            isLoading={isLoading}
            hasActiveFilters={hasActiveFilters}
            conceptsById={conceptsById}
            costCentersById={costCentersById}
            currencySymbol={currencySymbol}
            locale={locale}
            isTogglingId={isTogglingId}
            onEdit={onEdit}
            onToggleStatus={onToggleStatus}
            onCopyPix={onCopyPix}
            onClearFilters={onClearFilters}
            pagination={
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                totalItems={totalFiltered}
                itemsPerPage={perPage}
                onPageChange={onPageChange}
                onItemsPerPageChange={onPerPageChange}
                itemsLabel={tr.paginationItems}
                pageLabel={tr.paginationPage}
                perPageLabel={tr.paginationPerPage}
              />
            }
          />
        </>
      )}
    </div>
  );
};
