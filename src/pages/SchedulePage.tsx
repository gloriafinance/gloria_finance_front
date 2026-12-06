import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { ScheduleEventFormModal } from '../components/schedule/ScheduleEventFormModal';
import { ScheduleView } from '../components/ScheduleView';
import { Button, ConfirmDialog, PageHeader } from '../components/ui';
import {
  useChangeScheduleEventStatusMutation,
  useScheduleEventsQuery,
} from '../hooks/useScheduleApiQueries';
import { useTranslation } from '../i18n/useTranslation';
import {
  formatScheduleDate,
  formatScheduleTimeRange,
} from '../lib/scheduleFormatters';
import type {
  ScheduleEvent,
  ScheduleEventListParams,
  ScheduleEventStatus,
  ScheduleEventType,
  ScheduleEventVisibility,
} from '../services/scheduleApiService';

type ToastState = { type: 'success' | 'error'; message: string };

type StatusActionTarget = {
  event: ScheduleEvent;
  status: ScheduleEventStatus;
};

export const SchedulePage: React.FC = () => {
  const { t, currentLang } = useTranslation();

  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<ScheduleEvent | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimeout = useRef<number | null>(null);

  const [statusTarget, setStatusTarget] = useState<StatusActionTarget | null>(
    null
  );
  const [statusError, setStatusError] = useState<string | null>(null);

  const isFiltering = Boolean(typeFilter || statusFilter || visibilityFilter);

  const params = useMemo<ScheduleEventListParams>(
    () => ({
      page: currentPage,
      perPage,
      ...(typeFilter ? { type: typeFilter as ScheduleEventType } : {}),
      ...(statusFilter
        ? { status: statusFilter as ScheduleEventStatus }
        : {}),
      ...(visibilityFilter
        ? { visibility: visibilityFilter as ScheduleEventVisibility }
        : {}),
    }),
    [currentPage, perPage, typeFilter, statusFilter, visibilityFilter]
  );

  const query = useScheduleEventsQuery(params);
  const changeStatusMutation = useChangeScheduleEventStatusMutation();

  const totalItems = query.data?.count ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const events = query.data?.results ?? [];

  const showToast = (message: string, type: ToastState['type'] = 'success') => {
    if (toastTimeout.current) window.clearTimeout(toastTimeout.current);
    setToast({ type, message });
    toastTimeout.current = window.setTimeout(() => setToast(null), 3500);
  };

  const isStatusLoading = changeStatusMutation.isPending;

  const handleTypeChange = (value: string) => {
    setTypeFilter(value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleVisibilityChange = (value: string) => {
    setVisibilityFilter(value);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setTypeFilter('');
    setStatusFilter('');
    setVisibilityFilter('');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.min(Math.max(1, page), totalPages));
  };

  const handleItemsPerPageChange = (limit: number) => {
    setPerPage(limit);
    setCurrentPage(1);
  };

  const handleOpenCreate = () => {
    setEditingEvent(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (event: ScheduleEvent) => {
    setEditingEvent(event);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingEvent(null);
  };

  const handleSaved = (message: string) => {
    setIsFormOpen(false);
    setEditingEvent(null);
    showToast(message);
  };

  const handleChangeStatus = (
    event: ScheduleEvent,
    status: ScheduleEventStatus
  ) => {
    setStatusError(null);

    // Destructive transitions require an explicit confirmation.
    if (status === 'CANCELLED' || status === 'COMPLETED') {
      setStatusTarget({ event, status });
      return;
    }

    changeStatusMutation.mutate(
      { scheduleId: event.scheduleId, status },
      {
        onSuccess: () => showToast(t.schedule.statusUpdated),
        onError: (error) =>
          showToast(
            error instanceof Error && error.message
              ? error.message
              : t.schedule.statusUpdateError,
            'error'
          ),
      }
    );
  };

  const handleCloseStatusDialog = () => {
    if (isStatusLoading) return;
    setStatusTarget(null);
    setStatusError(null);
  };

  const handleConfirmStatus = () => {
    if (!statusTarget) return;
    setStatusError(null);

    changeStatusMutation.mutate(
      { scheduleId: statusTarget.event.scheduleId, status: statusTarget.status },
      {
        onSuccess: () => {
          setStatusTarget(null);
          showToast(t.schedule.statusUpdated);
        },
        onError: (error) =>
          setStatusError(
            error instanceof Error && error.message
              ? error.message
              : t.schedule.statusUpdateError
          ),
      }
    );
  };

  return (
    <>
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs animate-fade-in border border-slate-700">
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <div className="space-y-6 font-sans">
        <PageHeader
          eyebrow={t.schedule.eyebrow}
          title={t.schedule.title}
          subtitle={t.schedule.subtitle}
          count={query.data ? totalItems : undefined}
          icon={<CalendarDays className="w-5 h-5" />}
          actions={
            <>
              <Button
                variant="primary"
                size="md"
                icon={<CalendarPlus className="w-4 h-4" />}
                onClick={handleOpenCreate}
              >
                {t.schedule.newEvent}
              </Button>
              <Button
                variant="outline"
                size="md"
                icon={
                  <RefreshCw
                    className={`w-4 h-4 ${
                      query.isFetching ? 'animate-spin' : ''
                    }`}
                  />
                }
                onClick={() => void query.refetch()}
                disabled={query.isFetching}
              >
                {t.schedule.refresh}
              </Button>
            </>
          }
        />

        <ScheduleView
          events={events}
          totalItems={totalItems}
          currentPage={safePage}
          totalPages={totalPages}
          perPage={perPage}
          isLoading={query.isLoading}
          isError={query.isError}
          errorMessage={
            query.error instanceof Error ? query.error.message : undefined
          }
          isFiltering={isFiltering}
          typeFilter={typeFilter}
          statusFilter={statusFilter}
          visibilityFilter={visibilityFilter}
          onTypeChange={handleTypeChange}
          onStatusChange={handleStatusChange}
          onVisibilityChange={handleVisibilityChange}
          onClearFilters={handleClearFilters}
          onRetry={() => void query.refetch()}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
          onEdit={handleOpenEdit}
          onChangeStatus={handleChangeStatus}
          isStatusLoading={isStatusLoading}
        />
      </div>

      {statusTarget && (
        <ConfirmDialog
          isOpen
          onClose={handleCloseStatusDialog}
          onConfirm={handleConfirmStatus}
          title={
            statusTarget.status === 'CANCELLED'
              ? t.schedule.confirmCancelTitle
              : t.schedule.confirmCompleteTitle
          }
          description={
            statusTarget.status === 'CANCELLED'
              ? t.schedule.confirmCancelDescription
              : t.schedule.confirmCompleteDescription
          }
          confirmText={
            statusTarget.status === 'CANCELLED'
              ? t.schedule.confirmCancelAction
              : t.schedule.confirmCompleteAction
          }
          cancelText={t.common.cancel}
          variant={statusTarget.status === 'CANCELLED' ? 'danger' : 'warning'}
          isLoading={isStatusLoading}
          closeOnEsc={!isStatusLoading}
        >
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs space-y-1">
            <p className="font-bold text-slate-900 dark:text-white truncate">
              {statusTarget.event.title}
            </p>
            <p className="text-slate-500 dark:text-slate-400 truncate">
              {formatScheduleDate(
                statusTarget.event.startsAt,
                statusTarget.event.timezone,
                currentLang
              )}{' '}
              ·{' '}
              {formatScheduleTimeRange(
                statusTarget.event.startsAt,
                statusTarget.event.endsAt,
                statusTarget.event.timezone,
                currentLang
              )}
            </p>
          </div>

          {statusError && (
            <p
              role="alert"
              className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-400"
            >
              {statusError}
            </p>
          )}
        </ConfirmDialog>
      )}

      {isFormOpen && (
        <ScheduleEventFormModal
          key={editingEvent?.scheduleId ?? 'new'}
          isOpen
          event={editingEvent}
          onClose={handleCloseForm}
          onSaved={handleSaved}
        />
      )}
    </>
  );
};
