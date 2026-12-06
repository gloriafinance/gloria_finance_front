import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  CreditCard,
  Plus,
  Clock,
  CheckCircle,
  Calendar,
  Receipt,
  CheckCheck,
  LogIn,
} from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import {
  formatCurrency,
  getLocaleForSymbol,
  resolveCurrencySymbol,
} from '../lib/formatters';
import { useTranslation } from '../i18n/useTranslation';
import {
  useAccountsReceivableQuery,
  useAccountsReceivableSummaryQuery,
} from '../hooks/useAccountReceivableApiQueries';
import { useAccountsPayableQuery } from '../hooks/useAccountPayableApiQueries';
import {
  computeReceivableKpis,
  matchesReceivableSearch,
} from '../components/commitments/receivableFormatters';
import {
  computePayableKpis,
  matchesPayableSearch,
} from '../components/commitments/payableFormatters';
import {
  AccountReceivableStatus,
  AccountReceivableType,
  ApiAccountReceivableItem,
} from '../services/accountReceivableApiService';
import {
  AccountPayableStatus,
  ApiAccountPayableItem,
} from '../services/accountPayableApiService';
import { AccountsPayableTable } from '../components/commitments/AccountsPayableTable';
import { AddAccountPayableModal } from '../components/commitments/AddAccountPayableModal';
import { PayAccountPayableModal } from '../components/commitments/PayAccountPayableModal';
import { CommitmentsReceivablesList } from '../components/commitments/CommitmentsReceivablesList';
import { AddAccountReceivableModal } from '../components/commitments/AddAccountReceivableModal';
import { ViewAccountPayableModal } from '../components/commitments/ViewAccountPayableModal';
import { ViewAccountReceivableModal } from '../components/commitments/ViewAccountReceivableModal';
import {
  PageHeader,
  Button,
  StatGrid,
  StatCard,
  UnderlineTabs,
  TabItem,
  DataTable,
} from '../components/ui';

export const CommitmentsPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Auth / Tenant context
  const token = useAuthStore((s) => s.token);
  const symbolFormatMoney = useAuthStore((s) => s.symbolFormatMoney);
  const currencySymbol = useAuthStore((s) => s.currencySymbol);

  const activeCurrency = resolveCurrencySymbol(symbolFormatMoney || currencySymbol);
  const activeLocale = getLocaleForSymbol(activeCurrency);

  // Payables API Query State (server status filter + client-side search & pagination)
  const [payableStatusFilter, setPayableStatusFilter] = useState<
    AccountPayableStatus | ''
  >('');
  const [payableSearch, setPayableSearch] = useState('');
  const [payablePage, setPayablePage] = useState(1);
  const [payablePerPage, setPayablePerPage] = useState(10);

  const {
    data: payablesData,
    isLoading: isPayablesLoading,
    isFetching: isPayablesFetching,
    isError: isPayablesError,
    error: payablesError,
    refetch: refetchPayables,
  } = useAccountsPayableQuery({ status: payableStatusFilter });

  const payableItems = payablesData?.results ?? [];

  const filteredPayables = useMemo(() => {
    if (!payableSearch.trim()) return payableItems;
    return payableItems.filter((item) => matchesPayableSearch(item, payableSearch));
  }, [payableItems, payableSearch]);

  const payableKpis = useMemo(
    () => computePayableKpis(filteredPayables, activeCurrency),
    [filteredPayables, activeCurrency]
  );

  const pagedPayables = useMemo(() => {
    const start = (payablePage - 1) * payablePerPage;
    return filteredPayables.slice(start, start + payablePerPage);
  }, [filteredPayables, payablePage, payablePerPage]);

  const handlePayableStatusChange = (status: AccountPayableStatus | '') => {
    setPayableStatusFilter(status);
    setPayablePage(1);
  };

  const handlePayableSearchChange = (value: string) => {
    setPayableSearch(value);
    setPayablePage(1);
  };

  const handleClearPayableFilters = () => {
    setPayableStatusFilter('');
    setPayableSearch('');
    setPayablePage(1);
  };

  // Page Subtab State synced cleanly with URL (?tab=receivables)
  const activeSubTab: 'payables' | 'receivables' =
    searchParams.get('tab') === 'receivables' ? 'receivables' : 'payables';

  const handleSubTabChange = (tab: 'payables' | 'receivables') => {
    if (tab === 'receivables') {
      setSearchParams({ tab: 'receivables' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  // Receivables API Query State (filters & pagination)
  const [receivableStatusFilter, setReceivableStatusFilter] = useState<
    AccountReceivableStatus | ''
  >('');
  const [receivableTypeFilter, setReceivableTypeFilter] = useState<
    AccountReceivableType | ''
  >('');
  const [receivableSearch, setReceivableSearch] = useState('');
  const [receivablePage, setReceivablePage] = useState(1);
  const [receivablePerPage, setReceivablePerPage] = useState(10);

  const {
    data: receivablesData,
    isLoading: isReceivablesLoading,
    isFetching: isReceivablesFetching,
    isError: isReceivablesError,
    error: receivablesError,
    refetch: refetchReceivables,
  } = useAccountsReceivableQuery({
    status: receivableStatusFilter,
    type: receivableTypeFilter,
    page: receivablePage,
    perPage: receivablePerPage,
  });

  const {
    data: receivablesSummaryData,
    isLoading: isReceivablesSummaryLoading,
    refetch: refetchReceivablesSummary,
  } = useAccountsReceivableSummaryQuery(
    {
      status: receivableStatusFilter,
      type: receivableTypeFilter,
    },
    activeSubTab === 'receivables'
  );

  const receivableItems = receivablesData?.results ?? [];
  const totalReceivablesCount = receivablesData?.count ?? 0;

  // Compute filter-reactive KPIs and table items across all pages matching status/type + searchQuery
  const hasReceivableFilters = Boolean(
    receivableStatusFilter || receivableTypeFilter || receivableSearch.trim()
  );

  const searchMatchedSummaryItems = useMemo(() => {
    const baseItems =
      receivablesSummaryData?.items ??
      (receivableItems.length >= totalReceivablesCount ? receivableItems : []);
    if (!receivableSearch.trim()) return baseItems;
    return baseItems.filter((item) => matchesReceivableSearch(item, receivableSearch));
  }, [
    receivablesSummaryData?.items,
    receivableItems,
    totalReceivablesCount,
    receivableSearch,
  ]);

  const receivableKpis = useMemo(
    () => computeReceivableKpis(searchMatchedSummaryItems, activeCurrency),
    [searchMatchedSummaryItems, activeCurrency]
  );

  // When searching by text across the full summary dataset, slice for consistent table + KPI pagination
  const useClientSearchPagination =
    Boolean(receivableSearch.trim()) && Boolean(receivablesSummaryData?.items);

  const displayedReceivables = useMemo(() => {
    if (!useClientSearchPagination) return receivableItems;
    const start = (receivablePage - 1) * receivablePerPage;
    return searchMatchedSummaryItems.slice(start, start + receivablePerPage);
  }, [
    useClientSearchPagination,
    receivableItems,
    searchMatchedSummaryItems,
    receivablePage,
    receivablePerPage,
  ]);

  const displayedReceivablesTotal = useClientSearchPagination
    ? searchMatchedSummaryItems.length
    : totalReceivablesCount;

  const isReceivableKpisLoading =
    activeSubTab === 'receivables' &&
    !receivablesSummaryData &&
    (isReceivablesSummaryLoading || isReceivablesLoading) &&
    receivableItems.length < totalReceivablesCount;

  // Modals state
  const [isAddPayableOpen, setIsAddPayableOpen] = useState(false);
  const [isAddReceivableOpen, setIsAddReceivableOpen] = useState(false);
  const [viewingPayable, setViewingPayable] = useState<ApiAccountPayableItem | null>(
    null
  );
  const [payingPayable, setPayingPayable] = useState<ApiAccountPayableItem | null>(
    null
  );
  const [viewingReceivable, setViewingReceivable] =
    useState<ApiAccountReceivableItem | null>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const tabs: TabItem<'payables' | 'receivables'>[] = [
    {
      id: 'payables',
      label: t.commitments.tabPayables,
      icon: <CreditCard className="w-4 h-4" />,
      count: payablesData?.count ?? payableItems.length,
    },
    {
      id: 'receivables',
      label: t.commitments.tabReceivables,
      icon: <Calendar className="w-4 h-4" />,
      count: totalReceivablesCount,
    },
  ];

  const handleReceivableStatusChange = (status: AccountReceivableStatus | '') => {
    setReceivableStatusFilter(status);
    setReceivablePage(1);
  };

  const handleReceivableTypeChange = (type: AccountReceivableType | '') => {
    setReceivableTypeFilter(type);
    setReceivablePage(1);
  };

  const handleReceivableSearchChange = (value: string) => {
    setReceivableSearch(value);
    setReceivablePage(1);
  };

  const handleClearReceivableFilters = () => {
    setReceivableStatusFilter('');
    setReceivableTypeFilter('');
    setReceivableSearch('');
    setReceivablePage(1);
  };

  const handleRefreshReceivables = () => {
    refetchReceivables();
    refetchReceivablesSummary();
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Toast feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-60 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs animate-fade-in border border-slate-700">
          <CheckCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Standard Page Header */}
      <PageHeader
        eyebrow={t.commitments.eyebrow}
        title={t.commitments.title}
        subtitle={t.commitments.subtitle}
        icon={<Receipt className="w-5 h-5" />}
        actions={
          activeSubTab === 'payables' ? (
            token ? (
              <Button
                variant="primary"
                size="md"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => setIsAddPayableOpen(true)}
              >
                {t.commitments.newPayable}
              </Button>
            ) : undefined
          ) : (
            <Button
              variant="primary"
              size="md"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => setIsAddReceivableOpen(true)}
            >
              {t.commitments.receivables.newReceivable}
            </Button>
          )
        }
      />

      {/* KPI Overview Cards (dynamic per active tab & applied filters) */}
      {activeSubTab === 'receivables' ? (
        <StatGrid columns={4}>
          <StatCard
            label={t.commitments.receivables.kpiCommittedLabel}
            value={
              isReceivableKpisLoading
                ? '...'
                : formatCurrency(
                    receivableKpis.totalCommitted,
                    activeCurrency,
                    activeLocale
                  )
            }
            variant="blue"
            icon={<Receipt className="w-5 h-5" />}
            subtitle={`${receivableKpis.matchingCount} ${t.commitments.receivables.kpiCommittedSub}`}
            footer={
              hasReceivableFilters
                ? t.commitments.receivables.kpiCommittedFooterFiltered
                : t.commitments.receivables.kpiCommittedFooterAll
            }
          />

          <StatCard
            label={t.commitments.receivables.kpiCollectedLabel}
            value={
              isReceivableKpisLoading
                ? '...'
                : formatCurrency(
                    receivableKpis.totalCollected,
                    activeCurrency,
                    activeLocale
                  )
            }
            variant="emerald"
            icon={<CheckCircle className="w-5 h-5" />}
            subtitle={`${receivableKpis.collectionRatePercent}% ${t.commitments.receivables.kpiCollectedSub}`}
            subtitleHighlight
            footer={t.commitments.receivables.kpiCollectedFooter}
          />

          <StatCard
            label={t.commitments.receivables.kpiPendingLabel}
            value={
              isReceivableKpisLoading
                ? '...'
                : formatCurrency(
                    receivableKpis.totalPending,
                    activeCurrency,
                    activeLocale
                  )
            }
            variant="amber"
            icon={<Clock className="w-5 h-5" />}
            subtitle={`${receivableKpis.pendingAccountsCount} ${t.commitments.receivables.kpiPendingSub}`}
            footer={t.commitments.receivables.kpiPendingFooter}
          />

          <StatCard
            label={t.commitments.receivables.kpiInstallmentsLabel}
            value={
              isReceivableKpisLoading ? '...' : receivableKpis.pendingInstallmentsCount
            }
            variant="purple"
            icon={<Calendar className="w-5 h-5" />}
            subtitle={`${receivableKpis.paidInstallmentsCount}/${receivableKpis.totalInstallmentsCount} ${t.commitments.receivables.kpiInstallmentsSub}`}
            subtitleHighlight
            footer={
              receivablesSummaryData && !receivablesSummaryData.isComplete
                ? `${t.commitments.receivables.kpiInstallmentsFooter} (${t.commitments.receivables.kpiPartialNote})`
                : t.commitments.receivables.kpiInstallmentsFooter
            }
          />
        </StatGrid>
      ) : (
        <StatGrid columns={4}>
          <StatCard
            label={t.commitments.payables.kpiPendingLabel}
            value={
              isPayablesLoading
                ? '...'
                : formatCurrency(payableKpis.totalPending, activeCurrency, activeLocale)
            }
            variant="amber"
            icon={<Clock className="w-5 h-5" />}
            subtitle={`${payableKpis.pendingAccountsCount} ${t.commitments.payables.kpiAccountsSub}`}
            footer={t.commitments.payables.kpiPendingFooter}
          />

          <StatCard
            label={t.commitments.payables.kpiPaidLabel}
            value={
              isPayablesLoading
                ? '...'
                : formatCurrency(payableKpis.totalPaid, activeCurrency, activeLocale)
            }
            variant="emerald"
            icon={<CheckCircle className="w-5 h-5" />}
            subtitle={`${payableKpis.paymentRatePercent}% ${t.commitments.receivables.kpiCollectedSub}`}
            subtitleHighlight
            footer={t.commitments.payables.kpiPaidFooter}
          />

          <StatCard
            label={t.commitments.payables.kpiAccountsLabel}
            value={isPayablesLoading ? '...' : payableKpis.pendingAccountsCount}
            variant="blue"
            icon={<Receipt className="w-5 h-5" />}
            subtitle={`${payableKpis.matchingCount} ${t.commitments.tabPayables.toLowerCase()}`}
            footer={t.commitments.payables.kpiAccountsFooter}
          />

          <StatCard
            label={t.commitments.payables.kpiInstallmentsLabel}
            value={isPayablesLoading ? '...' : payableKpis.pendingInstallmentsCount}
            variant="purple"
            icon={<Calendar className="w-5 h-5" />}
            subtitle={`${payableKpis.paidInstallmentsCount}/${payableKpis.totalInstallmentsCount} ${t.commitments.payables.kpiInstallmentsSub}`}
            subtitleHighlight
            footer={t.commitments.payables.kpiInstallmentsFooter}
          />
        </StatGrid>
      )}

      {/* Underline Tabs Navigation */}
      <UnderlineTabs
        tabs={tabs}
        activeTab={activeSubTab}
        onChange={handleSubTabChange}
      />

      {/* Sub-tab 1: Payables Table */}
      {activeSubTab === 'payables' && (
        <div className="space-y-4">
          {!token && (
            <div className="bg-[#FF9E01]/10 dark:bg-[#FF9E01]/15 border border-[#FF9E01]/30 dark:border-[#FF9E01]/40 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FF9E01]/15 text-[#9e6200] dark:text-[#ffb333] flex items-center justify-center shrink-0">
                  <LogIn className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <p className="font-bold text-sm text-[#9e6200] dark:text-[#ffb333]">
                    {t.commitments.payables.demoSessionTitle}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {t.commitments.payables.demoSessionDescription}
                  </p>
                </div>
              </div>
              <Button
                variant="primary"
                size="sm"
                icon={<LogIn className="w-3.5 h-3.5" />}
                onClick={() => navigate('/login')}
              >
                {t.commitments.payables.goToLogin}
              </Button>
            </div>
          )}

          <AccountsPayableTable
            payables={pagedPayables}
            isLoading={isPayablesLoading}
            isFetching={isPayablesFetching}
            isError={isPayablesError}
            errorMessage={
              payablesError instanceof Error ? payablesError.message : undefined
            }
            onRetry={() => refetchPayables()}
            fallbackCurrency={activeCurrency}
            locale={activeLocale}
            statusFilter={payableStatusFilter}
            onStatusFilterChange={handlePayableStatusChange}
            searchQuery={payableSearch}
            onSearchQueryChange={handlePayableSearchChange}
            onClearFilters={handleClearPayableFilters}
            onViewPayable={(item) => setViewingPayable(item)}
            onPayPayable={(item) => setPayingPayable(item)}
            pagination={
              <DataTable.Pagination
                currentPage={payablePage}
                totalPages={Math.max(1, Math.ceil(filteredPayables.length / payablePerPage))}
                totalItems={filteredPayables.length}
                itemsPerPage={payablePerPage}
                onPageChange={(newPage) => setPayablePage(newPage)}
                onItemsPerPageChange={(newLimit) => {
                  setPayablePerPage(newLimit);
                  setPayablePage(1);
                }}
                itemsLabel={t.commitments.payables.paginationItemsLabel}
                pageLabel={t.commitments.payables.paginationPageLabel}
                perPageLabel={t.commitments.payables.paginationPerPageLabel}
              />
            }
          />
        </div>
      )}

      {/* Sub-tab 2: Receivables DataTable (Backend API) */}
      {activeSubTab === 'receivables' && (
        <CommitmentsReceivablesList
          receivables={displayedReceivables}
          isLoading={isReceivablesLoading}
          isFetching={isReceivablesFetching}
          isError={isReceivablesError}
          errorMessage={
            receivablesError instanceof Error ? receivablesError.message : undefined
          }
          onRetry={handleRefreshReceivables}
          fallbackCurrency={activeCurrency}
          locale={activeLocale}
          statusFilter={receivableStatusFilter}
          onStatusFilterChange={handleReceivableStatusChange}
          typeFilter={receivableTypeFilter}
          onTypeFilterChange={handleReceivableTypeChange}
          searchQuery={receivableSearch}
          onSearchQueryChange={handleReceivableSearchChange}
          onClearFilters={handleClearReceivableFilters}
          onViewReceivable={(item) => setViewingReceivable(item)}
          pagination={
            <DataTable.Pagination
              currentPage={receivablePage}
              totalPages={Math.max(1, Math.ceil(displayedReceivablesTotal / receivablePerPage))}
              totalItems={displayedReceivablesTotal}
              itemsPerPage={receivablePerPage}
              onPageChange={(newPage) => setReceivablePage(newPage)}
              onItemsPerPageChange={(newLimit) => {
                setReceivablePerPage(newLimit);
                setReceivablePage(1);
              }}
              itemsLabel={t.commitments.receivables.paginationItemsLabel}
              pageLabel={t.commitments.receivables.paginationPageLabel}
              perPageLabel={t.commitments.receivables.paginationPerPageLabel}
            />
          }
        />
      )}

      {/* Modal: Add Account Receivable */}
      {isAddReceivableOpen && (
        <AddAccountReceivableModal
          isOpen={isAddReceivableOpen}
          onClose={() => setIsAddReceivableOpen(false)}
          onCreated={(msg) => showToast(msg)}
        />
      )}

      {/* Modal: View Account Receivable (Read-only) */}
      {viewingReceivable && (
        <ViewAccountReceivableModal
          isOpen={!!viewingReceivable}
          onClose={() => setViewingReceivable(null)}
          receivable={viewingReceivable}
          fallbackCurrency={activeCurrency}
          locale={activeLocale}
        />
      )}

      {/* Modal: Add Payable */}
      {isAddPayableOpen && (
        <AddAccountPayableModal
          isOpen={isAddPayableOpen}
          onClose={() => setIsAddPayableOpen(false)}
          onCreated={(message) => {
            showToast(message);
            void refetchPayables();
          }}
        />
      )}

      {/* Modal: View Payable (Read-only) */}
      {viewingPayable && (
        <ViewAccountPayableModal
          isOpen={!!viewingPayable}
          onClose={() => setViewingPayable(null)}
          payable={viewingPayable}
          fallbackCurrency={activeCurrency}
          locale={activeLocale}
          onOpenPayment={(payable) => {
            setViewingPayable(null);
            setPayingPayable(payable);
          }}
        />
      )}

      {/* Modal: Pay Account Payable */}
      {payingPayable && (
        <PayAccountPayableModal
          key={payingPayable.accountPayableId}
          isOpen={!!payingPayable}
          onClose={() => setPayingPayable(null)}
          payable={payingPayable}
          fallbackCurrency={activeCurrency}
          onPaid={(message) => {
            showToast(message);
            void refetchPayables();
          }}
        />
      )}
    </div>
  );
};
