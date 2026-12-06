import React from 'react';
import {
  ApiAvailabilityAccount,
  ApiDreReport,
  ApiPayablesDashboard,
  ApiReceivablesDashboard,
} from '../services/dashboardApiService';
import { ChurchTenant, FinancialRecord } from '../types/gloria';
import { DashboardAvailabilityAccounts } from './dashboard/DashboardAvailabilityAccounts';
import { DashboardHeader } from './dashboard/DashboardHeader';
import { DashboardKpiGrid } from './dashboard/DashboardKpiGrid';
import { DashboardPayables } from './dashboard/DashboardPayables';
import { DashboardReceivables } from './dashboard/DashboardReceivables';
import { DashboardRecentLedger } from './dashboard/DashboardRecentLedger';
import { DashboardFinancialCharts } from './dashboard/DashboardFinancialCharts';
import { DashboardSkeleton } from './dashboard/DashboardSkeleton';
import { calculateDashboardMetrics } from '../lib/dashboardMetrics';
import { resolveCurrencySymbol, isSameCurrency } from '../lib/formatters';

interface DashboardViewProps {
  church: ChurchTenant;
  availabilityAccounts: ApiAvailabilityAccount[];
  records: FinancialRecord[];
  apiPayablesData?: ApiPayablesDashboard;
  apiReceivablesData?: ApiReceivablesDashboard;
  apiDreData?: ApiDreReport;
  isApiLoading?: boolean;
  isApiFetching?: boolean;
  onRefreshApiData?: () => void;
  onOpenAddRecord: () => void;
  onNavigateToTab: (tab: string) => void;
}

/**
 * DashboardView orchestrates the Executive Treasury Dashboard with optimized hierarchy:
 * 1. DashboardHeader (Streamlined, compact, non-redundant, action-oriented)
 * 2. DashboardKpiGrid (High-contrast KPIs with monthly trends & comparisons)
 * 3. Commitments Grid (Contas a Pagar & Contas a Receber positioned right after KPIs)
 * 4. DashboardFinancialCharts (6-month evolution of Income vs Expense and Net Surplus)
 * 5. DashboardAvailabilityAccounts (Compact, high-density, multi-currency support)
 * 6. DashboardRecentLedger (General ledger recent entries)
 */
export const DashboardView: React.FC<DashboardViewProps> = ({
  church,
  availabilityAccounts,
  records,
  apiPayablesData,
  apiReceivablesData,
  apiDreData,
  isApiLoading = false,
  isApiFetching = false,
  onRefreshApiData,
  onOpenAddRecord,
  onNavigateToTab,
}) => {
  // Default currency symbol of the logged-in church (e.g. "R$")
  const defaultCurrencySymbol = resolveCurrencySymbol(
    church.currency || church.symbolFormatMoney || 'R$'
  );
  const activeCurrency = defaultCurrencySymbol;
  const activeLocale = church.lang || 'pt-BR';

  // Filter accounts whose currency matches the default currency of the church
  const defaultCurrencyAccounts = React.useMemo(() => {
    return availabilityAccounts.filter((a) =>
      isSameCurrency(a.symbol || defaultCurrencySymbol, defaultCurrencySymbol)
    );
  }, [availabilityAccounts, defaultCurrencySymbol]);

  // Identify any accounts in foreign or different currencies
  const foreignCurrencyAccounts = React.useMemo(() => {
    return availabilityAccounts.filter(
      (a) => !isSameCurrency(a.symbol || defaultCurrencySymbol, defaultCurrencySymbol)
    );
  }, [availabilityAccounts, defaultCurrencySymbol]);

  // 1. Total consolidated liquid availability balance ONLY for default currency accounts
  const totalBalance = React.useMemo(() => {
    return defaultCurrencyAccounts.reduce(
      (sum, a) => sum + (a.balance || 0),
      0
    );
  }, [defaultCurrencyAccounts]);

  // 2. Compute financial metrics, monthly comparisons, and 6-month trends
  const metrics = React.useMemo(() => {
    return calculateDashboardMetrics(
      records,
      2026,
      10,
      apiDreData?.totalRevenue,
      apiDreData?.totalExpenses,
      apiDreData?.netResult
    );
  }, [records, apiDreData]);

  return (
    <div className="space-y-6 font-sans">
      {/* 1. Header Executivo Otimizado */}
      <DashboardHeader
        church={church}
        isApiFetching={isApiFetching}
        onRefreshApiData={onRefreshApiData}
        onOpenAddRecord={onOpenAddRecord}
        onNavigateToTab={onNavigateToTab}
      />

      {isApiLoading ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* 2. KPIs Executivos com Tendências e Comparações */}
          <DashboardKpiGrid
            totalBalance={totalBalance}
            totalIncome={metrics.currentIncome}
            totalExpense={metrics.currentExpense}
            netSurplus={metrics.currentNetResult}
            operatingRatio={metrics.operatingRatio}
            accountsCount={defaultCurrencyAccounts.length}
            totalAccountsCount={availabilityAccounts.length}
            otherCurrenciesCount={foreignCurrencyAccounts.length}
            currency={activeCurrency}
            locale={activeLocale}
            prevIncome={metrics.prevIncome}
            prevExpense={metrics.prevExpense}
            incomeTrendPercent={metrics.incomeTrendPercent}
            expenseTrendPercent={metrics.expenseTrendPercent}
          />

          {/* 3. Hierarquia Reorganizada: Contas a Pagar & Contas a Receber Imediatamente Após os KPIs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <DashboardPayables
              payablesData={apiPayablesData}
              currency={activeCurrency}
              locale={activeLocale}
              onNavigateToCommitments={() => onNavigateToTab('commitments')}
            />
            <DashboardReceivables
              receivablesData={apiReceivablesData}
              currency={activeCurrency}
              locale={activeLocale}
              onNavigateToCommitments={() => onNavigateToTab('commitments?tab=receivables')}
            />
          </div>

          {/* 4. Gráficos Financeiros: Evolução dos Últimos 6 Meses */}
          <DashboardFinancialCharts
            data={metrics.last6Months}
            averageIncome={metrics.averageMonthlyIncome}
            averageExpense={metrics.averageMonthlyExpense}
            averageNet={metrics.averageMonthlyNet}
            currency={activeCurrency}
            locale={activeLocale}
          />

          {/* 5. Contas de Disponibilidade Compactas & Multimoeda */}
          <DashboardAvailabilityAccounts
            accounts={availabilityAccounts}
            locale={activeLocale}
            baseCurrency={activeCurrency}
          />

          {/* 6. Últimos Lançamentos do Livro Caixa / Razão */}
          <DashboardRecentLedger
            records={records}
            currency={activeCurrency}
            locale={activeLocale}
            onNavigateToRecords={() => onNavigateToTab('records')}
          />
        </>
      )}
    </div>
  );
};
