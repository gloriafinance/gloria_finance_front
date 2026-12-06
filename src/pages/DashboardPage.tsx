import React from "react";
import { useNavigate } from "react-router-dom";
import { DashboardView } from "../components/DashboardView";
import {
  useDashboardAvailabilityAccountsQuery,
  useDashboardDreQuery,
  useDashboardPayablesQuery,
  useDashboardReceivablesQuery,
} from "../hooks/useDashboardApiQueries";
import { useFinancialRecordsQuery } from "../hooks/useFinancialRecordsApiQueries";
import { useAuthStore } from "../store/useAuthStore";
import { useGloriaStore } from "../store/useGloriaStore";
import { resolveCurrencySymbol } from "../lib/formatters";

/**
 * DashboardPage orchestrates:
 * 1. Data Fetching via React Query hooks with automatic auth headers and dynamic church context
 * 2. Currency, language, and session metadata from useAuthStore
 * 3. Composition with DashboardView
 */
export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  // Local Domain Store (fallback metadata & global modals)
  const localChurch = useGloriaStore((s) => s.church);
  const openAddRecord = useGloriaStore((s) => s.openAddRecord);

  // Authenticated Session Store (Active Church, Currency, Language)
  const authSymbolMoney = useAuthStore((s) => s.symbolFormatMoney);
  const authCurrencySymbol = useAuthStore((s) => s.currencySymbol);
  const authLang = useAuthStore((s) => s.lang);
  const authAsaasConnect = useAuthStore((s) => s.asaasConnect);
  const sessionChurch = useAuthStore((s) => s.churchSession);

  // Effective Church Context (from logged session or store)
  const effectiveChurch = React.useMemo(() => {
    const rawSymbol =
      authSymbolMoney ||
      sessionChurch?.symbolFormatMoney ||
      localChurch.symbolFormatMoney ||
      "R$";
    const resolvedSymbol = resolveCurrencySymbol(
      authCurrencySymbol || rawSymbol || localChurch.currency || "R$",
    );

    return {
      ...localChurch,
      id: sessionChurch?.churchId || localChurch.id,
      name: sessionChurch?.name || localChurch.name,
      currency: resolvedSymbol,
      symbolFormatMoney: rawSymbol,
      lang: authLang || sessionChurch?.lang || localChurch.lang || "pt-BR",
      country: sessionChurch?.country || localChurch.country || "BR",
      asaasConnect:
        typeof authAsaasConnect === "boolean"
          ? authAsaasConnect
          : sessionChurch?.asaasConnect || false,
    };
  }, [
    localChurch,
    sessionChurch,
    authSymbolMoney,
    authCurrencySymbol,
    authLang,
    authAsaasConnect,
  ]);

  // Official Gloria Finance API Queries
  const {
    data: availabilityAccounts = [],
    isLoading: isAccountsLoading,
    isFetching: isAccountsFetching,
    refetch: refetchAccounts,
  } = useDashboardAvailabilityAccountsQuery();

  const {
    data: apiPayables,
    isLoading: isPayablesLoading,
    refetch: refetchPayables,
  } = useDashboardPayablesQuery();

  const {
    data: apiReceivables,
    isLoading: isReceivablesLoading,
    refetch: refetchReceivables,
  } = useDashboardReceivablesQuery();

  const {
    data: apiDre,
    isLoading: isDreLoading,
    refetch: refetchDre,
  } = useDashboardDreQuery();

  const {
    data: recordsResult,
    isLoading: isRecordsLoading,
    refetch: refetchRecords,
  } = useFinancialRecordsQuery();

  const apiRecords = recordsResult?.records || [];
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const handleRefreshAll = async () => {
    if (isRefreshing) return;

    setIsRefreshing(true);
    try {
      await Promise.all([
        refetchAccounts(),
        refetchPayables(),
        refetchReceivables(),
        refetchDre(),
        refetchRecords(),
      ]);
    } catch {
      // Each query renders its own error state.
    } finally {
      setIsRefreshing(false);
    }
  };

  const isGlobalLoading =
    isAccountsLoading ||
    isPayablesLoading ||
    isReceivablesLoading ||
    isDreLoading ||
    isRecordsLoading;

  return (
    <DashboardView
      church={effectiveChurch}
      availabilityAccounts={availabilityAccounts}
      records={apiRecords}
      apiPayablesData={apiPayables}
      apiReceivablesData={apiReceivables}
      apiDreData={apiDre}
      isApiLoading={isGlobalLoading || isRefreshing}
      isApiFetching={isRefreshing || isAccountsFetching}
      onRefreshApiData={handleRefreshAll}
            onOpenAddRecord={() => openAddRecord()}
      onNavigateToTab={(tab) => {
        if (tab === "cash_flow") navigate("/cash-flow");
        else navigate(`/${tab}`);
      }}
    />
  );
};
