import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Landmark,
  RefreshCw,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/useTranslation';
import { getLocaleForSymbol, resolveCurrencySymbol } from '../lib/formatters';
import { ApiRecurringPaymentCompetence } from '../services/recurringPaymentApiService';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';
import {
  useAsaasAccountsQuery,
  useManualAccountsQuery,
  useRecurringPaymentCompetenceQuery,
  useReconcileBillMutation,
  useReconcilePixQrMutation,
} from '../hooks/useRecurringPaymentApiQueries';
import {
  useCostCentersQuery,
  useFinancialConceptsQuery,
} from '../hooks/useFinancialRecordsApiQueries';
import { useDashboardAvailabilityAccountsQuery } from '../hooks/useDashboardApiQueries';
import { RecurringPaymentExecutionModal } from '../components/recurringPayments/RecurringPaymentExecutionModal';
import { RecurringPaymentManualRegistrationModal } from '../components/recurringPayments/RecurringPaymentManualRegistrationModal';
import {
  PaymentAccountOption,
  RecurringPaymentPaymentOptionsModal,
} from '../components/recurringPayments/RecurringPaymentPaymentOptionsModal';
import { RecurringPaymentMonthCards } from '../components/recurringPayments/RecurringPaymentMonthCards';
import { RecurringPaymentMonthDetailModal } from '../components/recurringPayments/RecurringPaymentMonthDetailModal';
import { RecurringPaymentMonthSelector } from '../components/recurringPayments/RecurringPaymentMonthSelector';
import { RecurringPaymentMonthSummary } from '../components/recurringPayments/RecurringPaymentMonthSummary';
import { RecurringPaymentsTabs } from '../components/recurringPayments/RecurringPaymentsTabs';
import {
  currentCompetence,
  shiftCompetence,
} from '../components/recurringPayments/recurringPaymentMonth';
import {
  canExecuteStatus,
  isPaidStatus,
} from '../components/recurringPayments/recurringPaymentStatus';
import { Button, EmptyState, FilterCard, PageHeader } from '../components/ui';

type ToastState = { type: 'success' | 'error'; message: string } | null;

/**
 * Monthly execution for recurring payments (H2).
 * GET /api/v1/recurring-payments?competence=YYYY-MM
 * PIX/boleto execution lives in RecurringPaymentExecutionModal.
 */
export const RecurringPaymentsMonthlyPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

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

  const [competence, setCompetence] = useState(currentCompetence());
  const [manualProcessing, setManualProcessing] = useState<{
    recurringPaymentId: string;
    competence: string;
    startedAt: number;
  } | null>(null);
  const manualProcessingActive =
    manualProcessing?.competence === competence;
  const {
    data: recurringPayments = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useRecurringPaymentCompetenceQuery(
    competence,
    manualProcessingActive ? 1500 : false
  );
  const asaas = useAsaasAccountsQuery();
  const manualAccounts = useManualAccountsQuery();
  const availabilityAccounts = useDashboardAvailabilityAccountsQuery();
  const { data: concepts = [] } = useFinancialConceptsQuery();
  const { data: costCenters = [] } = useCostCentersQuery();
  const reconcilePixQrMutation = useReconcilePixQrMutation();
  const reconcileBillMutation = useReconcileBillMutation();

  const conceptsById = useMemo(
    () => new Map(concepts.map((concept) => [concept.id, concept.name])),
    [concepts]
  );
  const costCentersById = useMemo(
    () => new Map(costCenters.map((costCenter) => [costCenter.id, costCenter.name])),
    [costCenters]
  );
  const accountNamesById = useMemo(
    () =>
      new Map(
        (availabilityAccounts.data ?? []).map((account) => [
          account.availabilityAccountId,
          account.accountName,
        ])
      ),
    [availabilityAccounts.data]
  );

  const [optionsItem, setOptionsItem] =
    useState<ApiRecurringPaymentCompetence | null>(null);
  const [executionItem, setExecutionItem] =
    useState<ApiRecurringPaymentCompetence | null>(null);
  const [executionAccountId, setExecutionAccountId] = useState<string | null>(
    null
  );
  const [manualItem, setManualItem] =
    useState<ApiRecurringPaymentCompetence | null>(null);
  const [manualAccountId, setManualAccountId] = useState<string | null>(null);
  const [detailItem, setDetailItem] =
    useState<ApiRecurringPaymentCompetence | null>(null);
  const [refreshingId, setRefreshingId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (type: 'success' | 'error', message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ type, message });
    toastTimer.current = setTimeout(() => setToast(null), 4000);
  };

  const paymentOptions = useMemo<PaymentAccountOption[]>(() => {
    const asaasOptions: PaymentAccountOption[] = asaas.accounts.map((account) => ({
      kind: 'ASAAS',
      availabilityAccountId: account.availabilityAccountId,
      accountName: account.accountName,
      accountType: 'ASAAS',
      bankName: account.bankName,
    }));
    const manualOptions: PaymentAccountOption[] = manualAccounts.accounts.map(
      (account) => ({
        kind: 'MANUAL',
        availabilityAccountId: account.availabilityAccountId,
        accountName: account.accountName,
        accountType: account.accountType,
        bankName: account.bankName,
        requiresVoucher: account.requiresVoucher,
      })
    );
    return [...asaasOptions, ...manualOptions];
  }, [asaas.accounts, manualAccounts.accounts]);

  const items = recurringPayments;
  const manualProcessingId = manualProcessingActive
    ? manualProcessing?.recurringPaymentId ?? null
    : null;
  const accountsLoading = asaas.isLoading;
  const pageLoading = isLoading || accountsLoading;
  const hasAsaas = asaas.hasAsaas;
  const hasPaymentAccounts = paymentOptions.length > 0;
  const showNoAsaas = !accountsLoading && !hasAsaas;

  const summary = useMemo(() => {
    const pending = items.filter((item) =>
      canExecuteStatus(item.competenceStatus)
    ).length;
    const paid = items.filter((item) =>
      isPaidStatus(item.competenceStatus)
    ).length;
    const fixedPending = items
      .filter(
        (item) =>
          canExecuteStatus(item.competenceStatus) && item.type === 'FIXED'
      )
      .reduce((total, item) => total + (item.amount ?? 0), 0);
    const variablePending = items.filter(
      (item) =>
        canExecuteStatus(item.competenceStatus) && item.type === 'VARIABLE'
    ).length;

    return { pending, paid, fixedPending, variablePending };
  }, [items]);

  const detailAccountName = useMemo(() => {
    if (!detailItem) return undefined;
    const accountId = detailItem.settlement?.availabilityAccountId;
    if (!accountId) return undefined;
    return accountNamesById.get(accountId);
  }, [detailItem, accountNamesById]);

  const handleSelectPaymentOption = (option: PaymentAccountOption) => {
    if (!optionsItem) return;
    const item = optionsItem;
    setOptionsItem(null);

    if (option.kind === 'ASAAS') {
      setExecutionAccountId(option.availabilityAccountId);
      setExecutionItem(item);
      return;
    }

    setManualAccountId(option.availabilityAccountId);
    setManualItem(item);
  };

  const handleRefresh = () => {
    void refetch();
    asaas.refetch();
  };

  const handlePrevious = () => {
    setCompetence((current) => shiftCompetence(current, -1));
  };

  const handleNext = () => {
    setCompetence((current) => shiftCompetence(current, 1));
  };

  const handleRefreshStatus = async (
    item: ApiRecurringPaymentCompetence
  ) => {
    const method = item.currentPayment?.paymentMethod;
    setRefreshingId(item.recurringPaymentId);

    try {
      if (method === 'PIX_QR') {
        await reconcilePixQrMutation.mutateAsync({
          recurringPaymentId: item.recurringPaymentId,
          competence: item.competence,
        });
      } else if (method === 'BILL') {
        await reconcileBillMutation.mutateAsync({
          recurringPaymentId: item.recurringPaymentId,
          competence: item.competence,
        });
      }
      void refetch();
      showToast('success', t.recurringPayments.monthToastRefreshed);
    } catch {
      showToast('error', t.recurringPayments.monthToastError);
    } finally {
      setRefreshingId(null);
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

      <div className="space-y-6">
        <PageHeader
          eyebrow={t.recurringPayments.monthEyebrow}
          title={t.recurringPayments.monthTitle}
          subtitle={t.recurringPayments.monthSubtitle}
          count={pageLoading ? undefined : items.length}
          icon={<CalendarClock className="w-5 h-5" />}
          actions={
            <Button
              variant="outline"
              size="md"
              icon={<RefreshCw className="w-4 h-4" />}
              isLoading={
                (isFetching && !manualProcessingActive) || accountsLoading
              }
              onClick={handleRefresh}
            >
              {t.recurringPayments.monthRefresh}
            </Button>
          }
        />

        <RecurringPaymentsTabs active="month" />

        <RecurringPaymentMonthSelector
          competence={competence}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />

        {isError && !isLoading ? (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-200/80 dark:border-rose-900/60 shadow-2xs">
            <EmptyState
              icon={<AlertTriangle className="w-7 h-7 text-rose-500" />}
              title={t.recurringPayments.monthErrorTitle}
              description={t.recurringPayments.monthErrorDescription}
              action={
                <Button
                  variant="primary"
                  size="sm"
                  icon={<RefreshCw className="w-3.5 h-3.5" />}
                  onClick={handleRefresh}
                >
                  {t.recurringPayments.monthRetry}
                </Button>
              }
            />
          </div>
        ) : pageLoading ? (
          <>
            <RecurringPaymentMonthSummary
              pending={summary.pending}
              paid={summary.paid}
              fixedPending={summary.fixedPending}
              variablePending={summary.variablePending}
              currencySymbol={currencySymbol}
              locale={locale}
              isLoading
            />
            <RecurringPaymentMonthCards
              items={[]}
              isLoading
              hasPaymentAccounts={false}
              manualProcessingId={null}
              conceptsById={conceptsById}
              costCentersById={costCentersById}
              currencySymbol={currencySymbol}
              locale={locale}
              refreshingId={null}
              onPay={() => undefined}
              onRetry={() => undefined}
              onRefreshStatus={() => undefined}
              onDetails={() => undefined}
            />
          </>
        ) : items.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
            <EmptyState
              icon={<Landmark className="w-7 h-7" />}
              title={t.recurringPayments.monthEmptyTitle}
              description={t.recurringPayments.monthEmptyDescription}
              action={
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => navigate('/recurring-payments/configuration')}
                >
                  {t.recurringPayments.monthEmptyCta}
                </Button>
              }
            />
          </div>
        ) : (
          <>
            {showNoAsaas && (
              <FilterCard className="flex items-start gap-3">
                <Landmark className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {t.recurringPayments.monthNoAsaasTitle}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {t.recurringPayments.monthNoAsaasDescription}
                  </p>
                </div>
              </FilterCard>
            )}

            <RecurringPaymentMonthSummary
              pending={summary.pending}
              paid={summary.paid}
              fixedPending={summary.fixedPending}
              variablePending={summary.variablePending}
              currencySymbol={currencySymbol}
              locale={locale}
              isLoading={false}
            />

            <RecurringPaymentMonthCards
              items={items}
              isLoading={false}
              hasPaymentAccounts={hasPaymentAccounts}
              manualProcessingId={manualProcessingId}
              conceptsById={conceptsById}
              costCentersById={costCentersById}
              currencySymbol={currencySymbol}
              locale={locale}
              refreshingId={refreshingId}
              onPay={(item) => setOptionsItem(item)}
              onRetry={(item) => setOptionsItem(item)}
              onRefreshStatus={(item) => {
                void handleRefreshStatus(item);
              }}
              onDetails={(item) => setDetailItem(item)}
            />
          </>
        )}
      </div>

      {optionsItem && (
        <RecurringPaymentPaymentOptionsModal
          key={`${optionsItem.recurringPaymentId}-${optionsItem.competence}`}
          isOpen={Boolean(optionsItem)}
          onClose={() => setOptionsItem(null)}
          item={optionsItem}
          options={paymentOptions}
          currencySymbol={currencySymbol}
          locale={locale}
          onSelect={handleSelectPaymentOption}
        />
      )}

      {detailItem && (
        <RecurringPaymentMonthDetailModal
          isOpen={Boolean(detailItem)}
          onClose={() => setDetailItem(null)}
          item={detailItem}
          accountName={detailAccountName}
          currencySymbol={currencySymbol}
          locale={locale}
          onCanceled={() => {
            showToast('success', t.recurringPayments.manual.cancelRecordSuccess);
            void refetch();
          }}
        />
      )}

      {executionItem && (
        <RecurringPaymentExecutionModal
          key={`${executionItem.recurringPaymentId}-${executionItem.competence}`}
          isOpen={Boolean(executionItem)}
          onClose={() => {
            setExecutionItem(null);
            setExecutionAccountId(null);
          }}
          item={executionItem}
          accounts={asaas.accounts}
          initialAccountId={executionAccountId ?? undefined}
          onBackToOptions={() => {
            const item = executionItem;
            setExecutionItem(null);
            setExecutionAccountId(null);
            if (item) setOptionsItem(item);
          }}
          currencySymbol={currencySymbol}
          locale={locale}
        />
      )}

      {manualItem && (
        <RecurringPaymentManualRegistrationModal
          key={`${manualItem.recurringPaymentId}-${manualItem.competence}`}
          isOpen={Boolean(manualItem)}
          onClose={() => {
            setManualItem(null);
            setManualAccountId(null);
          }}
          item={manualItem}
          accounts={manualAccounts.accounts}
          initialAccountId={manualAccountId ?? undefined}
          initialStep="form"
          currencySymbol={currencySymbol}
          onSaved={(message, processing) => {
            showToast('success', message);
            if (processing && manualItem) {
              const startedAt = Date.now();
              setManualProcessing({
                recurringPaymentId: manualItem.recurringPaymentId,
                competence: manualItem.competence,
                startedAt,
              });
              window.setTimeout(() => {
                setManualProcessing((current) =>
                  current && current.startedAt === startedAt ? null : current
                );
              }, 30000);
            }
            void refetch();
          }}
        />
      )}
    </div>
  );
};
