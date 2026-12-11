import React, { useState, useMemo } from 'react';
import { PurchasesView } from '../components/purchases/PurchasesView';
import { PurchasesFilterState } from '../components/purchases/PurchasesFiltersBar';
import { useGloriaStore } from '../store/useGloriaStore';
import { useAuthStore } from '../store/useAuthStore';
import {
  usePurchasesQuery,
  useSavePurchaseMutation,
  useSaveCreditPurchaseMutation,
  useSuppliersQuery,
} from '../hooks/usePurchaseApiQueries';
import {
  useFinancialConceptsQuery,
  useCostCentersQuery,
} from '../hooks/useFinancialRecordsApiQueries';
import { useDashboardAvailabilityAccountsQuery } from '../hooks/useDashboardApiQueries';
import {
  SaveCashPurchaseInput,
  SaveCreditPurchaseInput,
} from '../services/purchaseApiService';
import { BankAccount, CostCenter, Supplier } from '../types/gloria';
import { useTranslation } from '../i18n/useTranslation';
import { CurrencyFormatter, formatToApiDate } from '../lib/formatters';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { Button } from '../components/ui';

/**
 * PurchasesPage:
 * Orchestrates Purchases data fetching (GET /api/v1/purchase),
 * Backend Cost Centers integration (GET /api/v1/finance/configuration/cost-center/{churchId}),
 * Suppliers directory and registration,
 * Cash Purchases creation (POST /api/v1/purchase),
 * Credit Purchases creation (POST /api/v1/purchase/credit),
 * OCR invoice auto-reading, and accounts payable linking.
 */
export const PurchasesPage: React.FC = () => {
  const { t, currentLang } = useTranslation();
  CurrencyFormatter.updateLocale(currentLang);

  // Stores
  const localChurch = useGloriaStore((s) => s.church);
  const localCostCenters = useGloriaStore((s) => s.costCenters);
  const suppliers = useGloriaStore((s) => s.suppliers);
  const addSupplier = useGloriaStore((s) => s.addSupplier);

  const sessionChurch = useAuthStore((s) => s.churchSession);
  const authCurrencySymbol = useAuthStore((s) => s.currencySymbol);
  const authSymbolMoney = useAuthStore((s) => s.symbolFormatMoney);

  // Currency resolution: Prioritize Brazilian Real when session indicates BRL/Brazil
  const currencySymbol = useMemo(() => {
    if (authCurrencySymbol && authCurrencySymbol !== '$') return authCurrencySymbol;
    if (
      sessionChurch?.symbolFormatMoney === 'BRL' ||
      sessionChurch?.country === 'BR' ||
      currentLang === 'pt-BR'
    ) {
      return 'R$';
    }
    if (authSymbolMoney === 'BRL') return 'R$';
    return authCurrencySymbol || localChurch?.currency || 'R$';
  }, [authCurrencySymbol, authSymbolMoney, sessionChurch, currentLang, localChurch]);

  // State: Pagination
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [perPage, setPerPage] = useState<number>(10);

  // State: Filters
  const [filters, setFilters] = useState<PurchasesFilterState>({
    search: '',
    costCenter: 'ALL',
    startDate: '',
    endDate: '',
  });

  // State: Feedback toasts
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // API: Backend Cost Centers integration
  const { data: apiCostCenters = [] } = useCostCentersQuery();
  const costCenters: CostCenter[] = useMemo(() => {
    if (apiCostCenters && apiCostCenters.length > 0) {
      return apiCostCenters.map((cc) => {
        const local = localCostCenters.find((l) => l.id === cc.id);
        return {
          id: cc.id,
          name: cc.name,
          code: (cc as any).code || local?.code || '',
          leader: local?.leader || 'Administración',
          budget: local?.budget || 0,
          spent: local?.spent || 0,
          description: local?.description || cc.name,
          active: true,
        };
      });
    }
    return localCostCenters;
  }, [apiCostCenters, localCostCenters]);

  // API: Availability Accounts
  const { data: rawAccounts = [] } = useDashboardAvailabilityAccountsQuery();
  const accounts: BankAccount[] = useMemo(() => {
    return rawAccounts.map((a, idx) => ({
      id: a.availabilityAccountId,
      name: a.accountName,
      bank: a.source?.name || a.accountType,
      accountNumber: a.source?.bankInstruction?.account || '—',
      balance: a.balance,
      type: a.accountType === 'CASH' ? 'cash' : 'checking',
      accountType: a.accountType,
      color: idx % 3 === 0 ? '#462371' : idx % 3 === 1 ? '#3bd501' : '#FF9E01',
      symbol: a.symbol || currencySymbol,
    }));
  }, [rawAccounts, currencySymbol]);

  // API: Financial Concepts
  const { data: concepts = [] } = useFinancialConceptsQuery();

  // API: Suppliers (GET /api/v1/account-payable/supplier)
  const {
    data: apiSuppliers,
    isLoading: isLoadingSuppliers,
    isFetching: isFetchingSuppliers,
    isError: isErrorSuppliers,
    refetch: refetchSuppliers,
  } = useSuppliersQuery();
  const effectiveSuppliers: Supplier[] = useMemo(() => {
    if (Array.isArray(apiSuppliers) && apiSuppliers.length > 0) {
      return apiSuppliers.map((s: any, idx: number) => ({
        id: s.id || s.supplierId || s._id || `sup-${idx}`,
        name: s.name,
        dni: s.dni || s.cnpj || s.document || '',
        type: (s.type || 'SUPPLIER') as any,
        phone: s.phone || '',
        email: s.email,
        address: s.address,
        createdAt: s.createdAt,
      }));
    }
    return suppliers;
  }, [apiSuppliers, suppliers]);

  // API: Purchases Query
  const queryParams = useMemo(() => {
    return {
      page: currentPage,
      perPage,
      churchId: sessionChurch?.churchId || localChurch?.id,
      costCenter:
        filters.costCenter && filters.costCenter !== 'ALL'
          ? filters.costCenter
          : undefined,
      startDate: formatToApiDate(filters.startDate),
      endDate: formatToApiDate(filters.endDate),
    };
  }, [
    currentPage,
    perPage,
    sessionChurch?.churchId,
    localChurch?.id,
    filters.costCenter,
    filters.startDate,
    filters.endDate,
  ]);

  const {
    data: purchasesResponse,
    isLoading,
    isFetching,
    refetch,
  } = usePurchasesQuery(queryParams);

  const purchases = purchasesResponse?.results || [];
  const totalCount = purchasesResponse?.count ?? purchases.length;
  const nextPag = purchasesResponse?.nextPag ?? 0;

  // API Mutations
  const saveCashMutation = useSavePurchaseMutation();
  const saveCreditMutation = useSaveCreditPurchaseMutation();

  // Handlers
  const handleFilterChange = (partial: Partial<PurchasesFilterState>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      costCenter: 'ALL',
      startDate: '',
      endDate: '',
    });
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const handlePerPageChange = (newPerPage: number) => {
    setPerPage(newPerPage);
    setCurrentPage(1);
  };

  const handleSubmitCash = async (payload: SaveCashPurchaseInput) => {
    try {
      await saveCashMutation.mutateAsync(payload);
      setToast({
        type: 'success',
        message: t.purchases.modal.successCashCreated,
      });
      setTimeout(() => setToast(null), 5000);
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : 'Error al registrar la compra';
      setToast({
        type: 'error',
        message: errorMsg,
      });
    }
  };

  const handleSubmitCredit = async (payload: SaveCreditPurchaseInput) => {
    try {
      await saveCreditMutation.mutateAsync(payload);
      setToast({
        type: 'success',
        message: t.purchases.modal.successCreditCreated,
      });
      setTimeout(() => setToast(null), 5000);
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : 'Error al registrar la compra a crédito';
      setToast({
        type: 'error',
        message: errorMsg,
      });
    }
  };

  const handleAddSupplier = (supplierData: Omit<Supplier, 'id' | 'createdAt'>) => {
    addSupplier(supplierData);
    setToast({
      type: 'success',
      message: t.purchases.suppliers.modal.successCreated,
    });
    setTimeout(() => setToast(null), 5000);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      {/* Toast Feedback Notification */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-xs font-semibold ${
              toast.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
                : 'bg-rose-50 dark:bg-rose-950/80 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{toast.message}</span>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => setToast(null)}
              aria-label={t.common.close}
              title={t.common.close}
              icon={<X className="w-3.5 h-3.5" />}
              className="ml-2"
            />
          </div>
        </div>
      )}

      <PurchasesView
        purchases={purchases}
        totalCount={totalCount}
        nextPag={nextPag}
        currentPage={currentPage}
        perPage={perPage}
        isLoading={isLoading}
        isFetching={isFetching}
        currencySymbol={currencySymbol}
        filters={filters}
        costCenters={costCenters}
        accounts={accounts}
        concepts={concepts as any}
        suppliers={effectiveSuppliers}
        isLoadingSuppliers={isLoadingSuppliers}
        isFetchingSuppliers={isFetchingSuppliers}
        isErrorSuppliers={isErrorSuppliers}
        onRefreshSuppliers={() => refetchSuppliers()}
        isSubmittingCash={saveCashMutation.isPending}
        isSubmittingCredit={saveCreditMutation.isPending}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
        onPageChange={handlePageChange}
        onPerPageChange={handlePerPageChange}
        onRefresh={() => refetch()}
        onSubmitCash={handleSubmitCash}
        onSubmitCredit={handleSubmitCredit}
        onAddSupplier={handleAddSupplier}
      />
    </div>
  );
};
