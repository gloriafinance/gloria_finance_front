/**
 * React Query hooks integrating dashboard modules directly with Gloria Finance API
 */
import { useQuery } from '@tanstack/react-query';
import {
  DashboardApiService,
  ApiAvailabilityAccount,
  ApiPayablesDashboard,
  ApiReceivablesDashboard,
  ApiDreReport,
} from '../services/dashboardApiService';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';
import { isSameCurrency, resolveCurrencySymbol } from '../lib/formatters';

/**
 * Hook to query availability accounts & their individual balances from Gloria Finance API
 * (GET /api/v1/finance/configuration/availability-account/{churchId})
 */
export function useDashboardAvailabilityAccountsQuery() {
  const church = useGloriaStore((s) => s.church);
  const token = useAuthStore((s) => s.token);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);
  const churchId = sessionChurchId || church?.id;

  return useQuery<ApiAvailabilityAccount[]>({
    queryKey: ['dashboard', 'availability-accounts', churchId, token],
    queryFn: async () => {
      if (!token || !churchId) {
        return [];
      }

      try {
        const accounts = await DashboardApiService.getAvailabilityAccounts(churchId);
        if (Array.isArray(accounts)) {
          return accounts;
        }
      } catch (err) {
        console.warn('[Dashboard API] Error fetching availability accounts:', err);
      }
      return [];
    },
    enabled: Boolean(token && churchId),
    staleTime: 1000 * 60 * 2,
  });
}

/**
 * Hook to query accounts payable metrics from Gloria Finance API (GET /api/v1/account-payable/dashboard-data)
 */
export function useDashboardPayablesQuery() {
  const token = useAuthStore((s) => s.token);

  return useQuery<ApiPayablesDashboard>({
    queryKey: ['dashboard', 'payables', token],
    queryFn: async () => {
      if (token) {
        try {
          const remoteData = await DashboardApiService.getPayablesDashboard();
          if (remoteData) {
            const list = remoteData.accountPayables || [];
            const total = typeof remoteData.total === 'number' ? remoteData.total : 0;
            return {
              accountPayables: list,
              total,
              totalPayableAmount: total,
              pendingCount: list.length,
              recentPayables: list.map((p, idx) => ({
                id: p.accountPayableId || p.id || `ap-${idx}`,
                description: p.description,
                amount: p.amount,
                dueDate: p.dueDate || 'Sin fecha',
                status: p.status,
                supplier: p.supplier || 'Proveedor',
              })),
            };
          }
        } catch (err) {
          console.warn('[Dashboard API] Remote payables dashboard error:', err);
        }
      }
      return {
        accountPayables: [],
        total: 0,
        totalPayableAmount: 0,
        pendingCount: 0,
        recentPayables: [],
      };
    },
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 2,
  });
}

/**
 * Hook to query accounts receivable metrics from Gloria Finance API (GET /api/v1/account-receivable/dashboard-data)
 */
export function useDashboardReceivablesQuery() {
  const token = useAuthStore((s) => s.token);
  const symbolFormatMoney = useAuthStore((s) => s.symbolFormatMoney);
  const currencySymbol = useAuthStore((s) => s.currencySymbol);
  const churchCurrency = resolveCurrencySymbol(symbolFormatMoney || currencySymbol || 'R$');

  return useQuery<ApiReceivablesDashboard>({
    queryKey: ['dashboard', 'receivables', token, churchCurrency],
    queryFn: async () => {
      if (token) {
        try {
          const remoteData = await DashboardApiService.getReceivablesDashboard();
          if (remoteData && remoteData.loans) {
            const loans = remoteData.loans;
            const pendingLoans = loans.filter((l) => l.status === 'PENDING');
            const paidLoans = loans.filter((l) => l.status === 'PAID');

            const totalPendingAmount = pendingLoans
              .filter((l) => !l.symbol || isSameCurrency(l.symbol, churchCurrency))
              .reduce(
                (sum, l) => sum + (l.amountPending ?? Math.max(0, l.amountTotal - l.amountPaid)),
                0
              );
            const totalPaidAmount = paidLoans
              .filter((l) => !l.symbol || isSameCurrency(l.symbol, churchCurrency))
              .reduce((sum, l) => sum + (l.amountPaid ?? 0), 0);

            return {
              loans,
              total: remoteData.total || loans.length,
              totalReceivableAmount: totalPendingAmount,
              receivedThisMonth: totalPaidAmount,
              pendingCount: pendingLoans.length,
              confirmedCount: paidLoans.length,
              recentReceivables: loans.slice(0, 6).map((l) => ({
                id: l.accountReceivableId,
                description: l.description,
                amount: l.amountPending > 0 ? l.amountPending : l.amountTotal,
                dueDate: l.createdAt ? l.createdAt.slice(0, 10) : '—',
                status: l.status,
                member: l.debtorName,
              })),
            };
          }
        } catch (err) {
          console.warn('[Dashboard API] Remote receivables dashboard error:', err);
        }
      }

      return {
        loans: [],
        total: 0,
        totalReceivableAmount: 0,
        receivedThisMonth: 0,
        pendingCount: 0,
        confirmedCount: 0,
        recentReceivables: [],
      };
    },
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 2,
  });
}

/**
 * Hook to query DRE summary from Gloria Finance API (GET /api/v1/reports/finance/dre)
 */
export function useDashboardDreQuery() {
  const church = useGloriaStore((s) => s.church);
  const token = useAuthStore((s) => s.token);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);
  const churchId = sessionChurchId || church?.id;

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  return useQuery<ApiDreReport>({
    queryKey: ['dashboard', 'dre', churchId, currentYear, currentMonth, token],
    queryFn: async () => {
      if (token && churchId) {
        try {
          const remoteDre = await DashboardApiService.getDreReport(
            churchId,
            currentYear,
            currentMonth
          );
          if (remoteDre && typeof remoteDre === 'object') {
            const revenue =
              remoteDre.totalRevenue ??
              remoteDre.summary?.revenue ??
              0;
            const expenses =
              remoteDre.totalExpenses ??
              remoteDre.summary?.operatingExpenses ??
              0;
            const net =
              remoteDre.netResult ??
              remoteDre.summary?.netIncome ??
              revenue - expenses;

            return {
              totalRevenue: revenue,
              totalExpenses: expenses,
              netResult: net,
              summary: {
                revenue,
                operatingExpenses: expenses,
                grossProfit: revenue,
                netIncome: net,
              },
            };
          }
        } catch (err) {
          console.warn('[Dashboard API] Remote DRE error:', err);
        }
      }

      return {
        totalRevenue: 0,
        totalExpenses: 0,
        netResult: 0,
        summary: {
          revenue: 0,
          operatingExpenses: 0,
          grossProfit: 0,
          netIncome: 0,
        },
      };
    },
    enabled: Boolean(token && churchId),
    staleTime: 1000 * 60 * 2,
  });
}
