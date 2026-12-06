import {
  AlertTriangle,
  CalendarClock,
  CalendarDays,
  Eye,
  RefreshCw,
  Tag,
} from 'lucide-react';
import React from 'react';
import { useTranslation } from '../i18n/useTranslation';
import {
  getScheduleStatusMeta,
  getScheduleTypeLabel,
  getScheduleVisibilityLabel,
  SCHEDULE_STATUSES,
  SCHEDULE_TYPES,
  SCHEDULE_VISIBILITIES,
} from '../lib/scheduleMeta';
import type {
  ScheduleEvent,
  ScheduleEventStatus,
} from '../services/scheduleApiService';
import { ScheduleEventCard } from './schedule/ScheduleEventCard';
import { ScheduleEventGridSkeleton } from './schedule/ScheduleEventGridSkeleton';
import {
  Button,
  EmptyState,
  FilterCard,
  FormField,
  Pagination,
  Select,
} from './ui';

interface ScheduleViewProps {
  events: ScheduleEvent[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
  perPage: number;
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  isFiltering: boolean;
  typeFilter: string;
  statusFilter: string;
  visibilityFilter: string;
  onTypeChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onVisibilityChange: (value: string) => void;
  onClearFilters: () => void;
  onRetry: () => void;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (limit: number) => void;
  onEdit?: (event: ScheduleEvent) => void;
  onChangeStatus?: (event: ScheduleEvent, status: ScheduleEventStatus) => void;
  isStatusLoading?: boolean;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  events,
  totalItems,
  currentPage,
  totalPages,
  perPage,
  isLoading,
  isError,
  errorMessage,
  isFiltering,
  typeFilter,
  statusFilter,
  visibilityFilter,
  onTypeChange,
  onStatusChange,
  onVisibilityChange,
  onClearFilters,
  onRetry,
  onPageChange,
  onItemsPerPageChange,
  onEdit,
  onChangeStatus,
  isStatusLoading,
}) => {
  const { t } = useTranslation();

  const rangeStart = totalItems === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const rangeEnd = Math.min(currentPage * perPage, totalItems);

  const typeOptions = [
    { value: '', label: t.schedule.allTypes },
    ...SCHEDULE_TYPES.map((value) => ({
      value,
      label: getScheduleTypeLabel(t.schedule, value),
    })),
  ];

  const statusOptions = [
    { value: '', label: t.schedule.allStatuses },
    ...SCHEDULE_STATUSES.map((value) => ({
      value,
      label: getScheduleStatusMeta(t.schedule, value).label,
    })),
  ];

  const visibilityOptions = [
    { value: '', label: t.schedule.allVisibilities },
    ...SCHEDULE_VISIBILITIES.map((value) => ({
      value,
      label: getScheduleVisibilityLabel(t.schedule, value),
    })),
  ];

  return (
    <div className="space-y-6 font-sans">
      <FilterCard>
        <div className="flex flex-col lg:flex-row lg:items-end gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
            <FormField label={t.schedule.filterType}>
              <Select
                value={typeFilter}
                onChange={(event) => onTypeChange(event.target.value)}
                options={typeOptions}
                leftIcon={<CalendarDays className="w-4 h-4" />}
              />
            </FormField>

            <FormField label={t.schedule.filterStatus}>
              <Select
                value={statusFilter}
                onChange={(event) => onStatusChange(event.target.value)}
                options={statusOptions}
                leftIcon={<Tag className="w-4 h-4" />}
              />
            </FormField>

            <FormField label={t.schedule.filterVisibility}>
              <Select
                value={visibilityFilter}
                onChange={(event) => onVisibilityChange(event.target.value)}
                options={visibilityOptions}
                leftIcon={<Eye className="w-4 h-4" />}
              />
            </FormField>
          </div>

          {isFiltering && (
            <Button variant="outline" size="sm" onClick={onClearFilters}>
              {t.schedule.clearFilters}
            </Button>
          )}
        </div>
      </FilterCard>

      {isLoading ? (
        <ScheduleEventGridSkeleton label={t.schedule.loading} />
      ) : isError ? (
        <div className="bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/60 rounded-2xl p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 mx-auto flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {t.schedule.errorTitle}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {errorMessage || t.schedule.errorDescription}
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            icon={<RefreshCw className="w-3.5 h-3.5" />}
            onClick={onRetry}
          >
            {t.schedule.retry}
          </Button>
        </div>
      ) : events.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl">
          <EmptyState
            icon={<CalendarClock className="w-6 h-6" />}
            title={
              isFiltering
                ? t.schedule.emptyFilteredTitle
                : t.schedule.emptyTitle
            }
            description={
              isFiltering
                ? t.schedule.emptyFilteredDescription
                : t.schedule.emptyDescription
            }
            action={
              isFiltering ? (
                <Button variant="outline" size="sm" onClick={onClearFilters}>
                  {t.schedule.clearFilters}
                </Button>
              ) : undefined
            }
          />
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.schedule.showing}{' '}
            <strong className="font-mono font-bold text-slate-700 dark:text-slate-200">
              {rangeStart}
            </strong>
            {' – '}
            <strong className="font-mono font-bold text-slate-700 dark:text-slate-200">
              {rangeEnd}
            </strong>{' '}
            {t.schedule.of}{' '}
            <strong className="font-mono font-bold text-slate-700 dark:text-slate-200">
              {totalItems}
            </strong>{' '}
            {t.schedule.paginationItems}
          </p>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            aria-label={t.schedule.title}
          >
            {events.map((event) => (
              <ScheduleEventCard
                key={event.scheduleId}
                event={event}
                onEdit={onEdit}
                onChangeStatus={onChangeStatus}
                isStatusLoading={isStatusLoading}
              />
            ))}
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={perPage}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
              itemsLabel={t.schedule.paginationItems}
              pageLabel={t.schedule.paginationPage}
              perPageLabel={t.schedule.paginationPerPage}
            />
          </div>
        </div>
      )}
    </div>
  );
};
