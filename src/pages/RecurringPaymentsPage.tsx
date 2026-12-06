import React, { useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useRecurringPaymentsQuery, useUpdateRecurringPaymentMutation } from '../hooks/useRecurringPaymentApiQueries';
import { useCostCentersQuery, useFinancialConceptsQuery } from '../hooks/useFinancialRecordsApiQueries';
import { useTranslation } from '../i18n/useTranslation';
import { getLocaleForSymbol, resolveCurrencySymbol } from '../lib/formatters';
import { ApiRecurringPayment } from '../services/recurringPaymentApiService';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';
import { RecurringPaymentFormModal } from '../components/recurringPayments/RecurringPaymentFormModal';
import { RecurringPaymentsView } from '../components/recurringPayments/RecurringPaymentsView';
import {
  EMPTY_RECURRING_PAYMENTS_FILTERS,
  RecurringPaymentsFiltersState,
  buildRecurringPaymentPayload,
  getRecurringPaymentErrorDetails,
  matchesRecurringPaymentFilters,
  sumActiveFixedMonthly,
} from '../components/recurringPayments/recurringPaymentUtils';

type ToastState = { type: 'success' | 'error'; message: string } | null;

type FormState = { open: boolean; item: ApiRecurringPayment | null };

/**
 * RecurringPaymentsPage:
 * Orchestrates the configuration module (H1):
 * - GET  /api/v1/recurring-payments
 * - POST /api/v1/recurring-payments
 * - PUT  /api/v1/recurring-payments/:id
 *
 * Monthly execution (PIX/boleto) belongs to H2 and is intentionally absent.
 */
export const RecurringPaymentsPage: React.FC = () => {
  const { t } = useTranslation();

  const sessionChurch = useAuthStore((s) => s.churchSession);
  const authSymbolMoney = useAuthStore((s) => s.symbolFormatMoney);
  const authCurrencySymbol = useAuthStore((s) => s.currencySymbol);
  const localChurch = useGloriaStore((s) => s.church);

  const currencySymbol = resolveCurrencySymbol(
    authSymbolMoney ||
      authCurrencySymbol ||
      sessionChurch?.symbolFormatMoney ||
      localChurch.currency ||
      'R$'
  );
  const locale = getLocaleForSymbol(currencySymbol);

  const {
    data: recurringPayments = [],
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useRecurringPaymentsQuery();
  const { data: concepts = [] } = useFinancialConceptsQuery();
  const { data: costCenters = [] } = useCostCentersQuery();
  const updateMutation = useUpdateRecurringPaymentMutation();

  const activeExpenseConcepts = useMemo(
    () => concepts.filter((concept) => concept.active && concept.type === 'OUTGO'),
    [concepts]
  );

  const conceptsById = useMemo(
    () => new Map(concepts.map((concept) => [concept.id, concept.name])),
    [concepts]
  );
  const costCentersById = useMemo(
    () => new Map(costCenters.map((costCenter) => [costCenter.id, costCenter.name])),
    [costCenters]
  );

  const [filters, setFilters] = useState<RecurringPaymentsFiltersState>(
    EMPTY_RECURRING_PAYMENTS_FILTERS
  );
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [isTogglingId, setIsTogglingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<FormState>({
    open: false,
    item: null,
  });
  const [toast, setToast] = useState<ToastState>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (type: 'success' | 'error', message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ type, message });
    toastTimer.current = setTimeout(() => setToast(null), 4000);
  };

  const filteredItems = useMemo(
    () =>
      recurringPayments.filter((item) =>
        matchesRecurringPaymentFilters(item, filters)
      ),
    [recurringPayments, filters]
  );

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / perPage));
  const currentPage = Math.min(page, totalPages);

  const pagedItems = useMemo(() => {
    const start = (currentPage - 1) * perPage;
    return filteredItems.slice(start, start + perPage);
  }, [filteredItems, currentPage, perPage]);

  const summary = useMemo(() => {
    const total = recurringPayments.length;
    const active = recurringPayments.filter((item) => item.status === 'ACTIVE').length;
    return {
      total,
      active,
      inactive: total - active,
      fixedMonthly: sumActiveFixedMonthly(recurringPayments),
    };
  }, [recurringPayments]);

  const handleFiltersChange = (
    partial: Partial<RecurringPaymentsFiltersState>
  ) => {
    setFilters((previous) => ({ ...previous, ...partial }));
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters(EMPTY_RECURRING_PAYMENTS_FILTERS);
    setPage(1);
  };

  const handlePerPageChange = (nextPerPage: number) => {
    setPerPage(nextPerPage);
    setPage(1);
  };

  const handleNew = () => {
    setFormState({ open: true, item: null });
  };

  const handleEdit = (item: ApiRecurringPayment) => {
    setFormState({ open: true, item });
  };

  const handleCloseForm = () => {
    setFormState({ open: false, item: null });
  };

  const handleSaved = (message: string) => {
    showToast('success', message);
  };

  const handleToggleStatus = async (item: ApiRecurringPayment) => {
    const nextStatus = item.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    setIsTogglingId(item.recurringPaymentId);

    try {
      await updateMutation.mutateAsync({
        recurringPaymentId: item.recurringPaymentId,
        payload: buildRecurringPaymentPayload(item, { status: nextStatus }),
      });
      showToast(
        'success',
        nextStatus === 'ACTIVE'
          ? t.recurringPayments.toastActivated
          : t.recurringPayments.toastDeactivated
      );
    } catch (mutationError) {
      const { status, code } = getRecurringPaymentErrorDetails(mutationError);
      const message =
        status === 403
          ? t.recurringPayments.form.errorForbidden
          : code === 'RECURRING_PAYMENT_IN_PROGRESS'
            ? t.recurringPayments.form.errorInProgress
            : code === 'RECURRING_PAYMENT_FINANCIAL_CONCEPT_INVALID'
              ? t.recurringPayments.form.errorConceptInvalid
              : code === 'RECURRING_PAYMENT_COST_CENTER_INVALID'
                ? t.recurringPayments.form.errorCostCenterInvalid
                : t.recurringPayments.toastUpdateError;
      showToast('error', message);
    } finally {
      setIsTogglingId(null);
    }
  };

  const handleCopyPix = async (item: ApiRecurringPayment) => {
    const pixKey = item.pixDestination?.pixKey;
    if (!pixKey) return;

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard is not available');
      }
      await navigator.clipboard.writeText(pixKey);
      showToast('success', t.recurringPayments.toastPixCopied);
    } catch {
      showToast('error', t.recurringPayments.toastPixCopyError);
    }
  };

  return (
    <div className="relative font-sans">
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-60 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold border animate-fade-in ${
            toast.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
              : 'bg-rose-50 dark:bg-rose-950/80 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <RecurringPaymentsView
        items={pagedItems}
        totalAll={recurringPayments.length}
        totalFiltered={filteredItems.length}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        errorMessage={error instanceof Error ? error.message : undefined}
        onRetry={() => {
          void refetch();
        }}
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClearFilters={handleClearFilters}
        summary={summary}
        currencySymbol={currencySymbol}
        locale={locale}
        conceptsById={conceptsById}
        costCentersById={costCentersById}
        page={currentPage}
        perPage={perPage}
        onPageChange={setPage}
        onPerPageChange={handlePerPageChange}
        onNew={handleNew}
        onEdit={handleEdit}
        onToggleStatus={(item) => {
          void handleToggleStatus(item);
        }}
        onCopyPix={(item) => {
          void handleCopyPix(item);
        }}
        isTogglingId={isTogglingId}
      />

      {formState.open && (
        <RecurringPaymentFormModal
          key={formState.item?.recurringPaymentId ?? 'new'}
          isOpen={formState.open}
          onClose={handleCloseForm}
          recurringPayment={formState.item}
          concepts={activeExpenseConcepts}
          costCenters={costCenters}
          currencySymbol={currencySymbol}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
};
