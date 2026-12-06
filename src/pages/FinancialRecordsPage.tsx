import React, { useState } from "react";
import { FinancialRecordsView } from "../components/FinancialRecordsView";
import { RecordsFilterState } from "../components/records/RecordsFiltersBar";
import { useDashboardAvailabilityAccountsQuery } from "../hooks/useDashboardApiQueries";
import {
  useCancelFinancialRecordMutation,
  useFinancialConceptsQuery,
  useFinancialRecordsQuery,
} from "../hooks/useFinancialRecordsApiQueries";
import {
  FinancialRecordsApiService,
  downloadBlob,
} from "../services/financialRecordsApiService";
import { formatToApiDate } from "../lib/formatters";
import { useAuthStore } from "../store/useAuthStore";
import { useGloriaStore } from "../store/useGloriaStore";
import { BankAccount } from "../types/gloria";

/**
 * FinancialRecordsPage:
 * Orchestrates Libro Mayor records from Gloria Finance API (GET /api/v1/finance/financial-record),
 * remote filters, pagination, and cancellation of entries (PATCH /api/v1/finance/financial-record/cancel/{id}).
 */
export const FinancialRecordsPage: React.FC = () => {
  const localChurch = useGloriaStore((s) => s.church);
  const openAddRecord = useGloriaStore((s) => s.openAddRecord);

  // Authenticated Session Store Context
  const sessionChurch = useAuthStore((s) => s.churchSession);
  const authSymbolMoney = useAuthStore((s) => s.symbolFormatMoney);
  const authCurrencySymbol = useAuthStore((s) => s.currencySymbol);
  const authLang = useAuthStore((s) => s.lang);

  const effectiveChurch = React.useMemo(() => {
    return {
      ...localChurch,
      id: sessionChurch?.churchId || localChurch.id,
      name: sessionChurch?.name || localChurch.name,
      currency: authCurrencySymbol || localChurch.currency || "R$",
      symbolFormatMoney:
        authSymbolMoney ||
        sessionChurch?.symbolFormatMoney ||
        localChurch.symbolFormatMoney ||
        "BRL",
      lang: authLang || sessionChurch?.lang || localChurch.lang || "pt-BR",
      country: sessionChurch?.country || localChurch.country || "BR",
    };
  }, [
    localChurch,
    sessionChurch,
    authSymbolMoney,
    authCurrencySymbol,
    authLang,
  ]);

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [perPage, setPerPage] = useState<number>(20);

  // Filter State
  const [filters, setFilters] = useState<RecordsFilterState>({
    search: "",
    conceptType: "ALL",
    availabilityAccountId: "ALL",
    financialConceptId: "ALL",
    startDate: "",
    endDate: "",
  });

  // Fetch Accounts to populate dropdown and display symbols
  const { data: rawAccounts = [] } = useDashboardAvailabilityAccountsQuery();
  const accounts: BankAccount[] = React.useMemo(() => {
    return rawAccounts.map((a, idx) => ({
      id: a.availabilityAccountId,
      name: a.accountName,
      bank: a.source?.name || a.accountType,
      accountNumber: a.source?.bankInstruction?.account || "—",
      balance: a.balance,
      type: a.accountType === "CASH" ? "cash" : "checking",
      accountType: a.accountType,
      color: idx % 3 === 0 ? "#462371" : idx % 3 === 1 ? "#3bd501" : "#FF9E01",
      symbol: a.symbol,
    }));
  }, [rawAccounts]);

  // Fetch Financial Concepts from API
  const { data: concepts = [] } = useFinancialConceptsQuery();

  // Query Financial Records with active filters and pagination
  const {
    data: queryResult,
    isLoading,
    isFetching,
    refetch,
  } = useFinancialRecordsQuery({
    page: currentPage,
    perPage: perPage,
    conceptType:
      filters.conceptType !== "ALL" ? (filters.conceptType as any) : undefined,
    availabilityAccountId:
      filters.availabilityAccountId !== "ALL"
        ? filters.availabilityAccountId
        : undefined,
    financialConceptId:
      filters.financialConceptId !== "ALL"
        ? filters.financialConceptId
        : undefined,
    startDate: formatToApiDate(filters.startDate),
    endDate: formatToApiDate(filters.endDate),
  });

  // Client-side search refinement for terms not covered by backend query params (such as notes or member name)
  const displayedRecords = React.useMemo(() => {
    const list = queryResult?.records || [];
    if (!filters.search.trim()) return list;

    const term = filters.search.toLowerCase().trim();
    return list.filter(
      (r) =>
        r.concept.toLowerCase().includes(term) ||
        (r.description && r.description.toLowerCase().includes(term)) ||
        (r.costCenterName && r.costCenterName.toLowerCase().includes(term)) ||
        (r.tag && r.tag.toLowerCase().includes(term)) ||
        (r.accountName && r.accountName.toLowerCase().includes(term)) ||
        (r.notes && r.notes.toLowerCase().includes(term)) ||
        (r.memberName && r.memberName.toLowerCase().includes(term)),
    );
  }, [queryResult?.records, filters.search]);

  // Cancel Record Mutation
  const { mutateAsync: cancelRecordAsync, isPending: isCancelingRecord } =
    useCancelFinancialRecordMutation();

  // Export State
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const handleExport = async (format: "csv" | "pdf") => {
    try {
      setIsExporting(true);
      const churchId = sessionChurch?.churchId || effectiveChurch.id;
      const { blob, fileName } = await FinancialRecordsApiService.exportRecords(
        {
          churchId,
          page: currentPage,
          perPage: perPage,
          startDate: formatToApiDate(filters.startDate),
          endDate: formatToApiDate(filters.endDate),
          financialConceptId:
            filters.financialConceptId !== "ALL"
              ? filters.financialConceptId
              : undefined,
          availabilityAccountId:
            filters.availabilityAccountId !== "ALL"
              ? filters.availabilityAccountId
              : undefined,
          conceptType:
            filters.conceptType !== "ALL"
              ? (filters.conceptType as any)
              : undefined,
        },
        format,
      );

      downloadBlob(blob, fileName);
    } catch (err) {
      console.error("[FinancialRecordsPage] Error al exportar registros:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleFilterChange = (newFilters: Partial<RecordsFilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setCurrentPage(1); // Reset to page 1 on filter alteration
  };

  const handleClearFilters = () => {
    setFilters({
      search: "",
      conceptType: "ALL",
      availabilityAccountId: "ALL",
      financialConceptId: "ALL",
      startDate: "",
      endDate: "",
    });
    setCurrentPage(1);
  };

  const handlePerPageChange = (newPerPage: number) => {
    setPerPage(newPerPage);
    setCurrentPage(1);
  };

  return (
    <FinancialRecordsView
      records={displayedRecords}
      accounts={accounts}
      concepts={concepts}
      church={effectiveChurch}
      isLoading={isLoading}
      isFetching={isFetching}
      filters={filters}
      currentPage={currentPage}
      perPage={perPage}
      totalRecords={queryResult?.total || 0}
      hasMore={queryResult?.hasMore || false}
      onFilterChange={handleFilterChange}
      onClearFilters={handleClearFilters}
      onPageChange={setCurrentPage}
      onPerPageChange={handlePerPageChange}
      onRefresh={refetch}
      onOpenAddRecord={() => openAddRecord()}
      onCancelRecord={(id) => cancelRecordAsync(id)}
      isCancelingRecord={isCancelingRecord}
      onExport={handleExport}
      isExporting={isExporting}
    />
  );
};
