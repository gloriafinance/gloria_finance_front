import { useQuery } from '@tanstack/react-query';
import { useGloriaStore } from '../store/useGloriaStore';

export interface FinancialAnalytics {
  totalLiquidity: number;
  totalIncomeConfirmed: number;
  totalExpenseConfirmed: number;
  netResult: number;
  operationalMargin: number;
  tithesTotal: number;
  offeringsTotal: number;
  tithesOfferingsRatio: number;
  pendingPayablesTotal: number;
  pendingReceivablesTotal: number;
  coverageRatio: number; // liquidity / pending payables
  healthScore: 'EXCELLENT' | 'STABLE' | 'ATTENTION';
}

export function useFinancialAnalyticsQuery() {
  const records = useGloriaStore((s) => s.records);
  const accounts = useGloriaStore((s) => s.accounts);
  const payables = useGloriaStore((s) => s.payables);
  const receivables = useGloriaStore((s) => s.receivables);

  return useQuery<FinancialAnalytics>({
    queryKey: ['financialAnalytics', records.length, accounts, payables, receivables],
    queryFn: async () => {
      // Async calculation simulating deep ERP financial rollup
      const totalLiquidity = accounts.reduce((acc, a) => acc + a.balance, 0);

      const confirmedRecords = records.filter((r) => r.status === 'confirmed');
      const totalIncomeConfirmed = confirmedRecords
        .filter((r) => r.type === 'income')
        .reduce((sum, r) => sum + r.amount, 0);

      const totalExpenseConfirmed = confirmedRecords
        .filter((r) => r.type === 'expense')
        .reduce((sum, r) => sum + r.amount, 0);

      const netResult = totalIncomeConfirmed - totalExpenseConfirmed;
      const operationalMargin =
        totalIncomeConfirmed > 0 ? (netResult / totalIncomeConfirmed) * 100 : 0;

      const tithesTotal = confirmedRecords
        .filter((r) => r.category === 'tithes')
        .reduce((sum, r) => sum + r.amount, 0);

      const offeringsTotal = confirmedRecords
        .filter((r) => r.category === 'offerings')
        .reduce((sum, r) => sum + r.amount, 0);

      const tithesOfferingsRatio =
        offeringsTotal > 0 ? tithesTotal / offeringsTotal : 1;

      const pendingPayablesTotal = payables
        .filter((p) => p.status !== 'paid')
        .reduce(
          (sum, p) =>
            sum + (p.amountPending !== undefined ? p.amountPending : p.amount),
          0
        );

      const pendingReceivablesTotal = receivables
        .filter((r) => r.status === 'pending')
        .reduce((sum, r) => sum + r.amount, 0);

      const coverageRatio =
        pendingPayablesTotal > 0 ? totalLiquidity / pendingPayablesTotal : 999;

      let healthScore: 'EXCELLENT' | 'STABLE' | 'ATTENTION' = 'STABLE';
      if (coverageRatio >= 2.0 && netResult >= 0) {
        healthScore = 'EXCELLENT';
      } else if (coverageRatio < 1.0 || netResult < -500000) {
        healthScore = 'ATTENTION';
      }

      return {
        totalLiquidity,
        totalIncomeConfirmed,
        totalExpenseConfirmed,
        netResult,
        operationalMargin,
        tithesTotal,
        offeringsTotal,
        tithesOfferingsRatio,
        pendingPayablesTotal,
        pendingReceivablesTotal,
        coverageRatio,
        healthScore,
      };
    },
    staleTime: 1000 * 60, // 1 minute
  });
}

export function useAuditHealthCheckQuery() {
  const records = useGloriaStore((s) => s.records);
  const payables = useGloriaStore((s) => s.payables);
  const months = useGloriaStore((s) => s.financialMonths);

  return useQuery({
    queryKey: ['auditHealthCheck', records.length, payables.length, months.length],
    queryFn: async () => {
      const openMonthsCount = months.filter((m) => m.status === 'OPEN').length;
      const unattachedExpenses = records.filter(
        (r) => r.type === 'expense' && !r.hasAttachment && r.amount > 200000
      ).length;
      const overduePayables = payables.filter((p) => p.status === 'overdue').length;

      return {
        passed: openMonthsCount <= 2 && unattachedExpenses === 0 && overduePayables === 0,
        openMonthsCount,
        unattachedExpenses,
        overduePayables,
        recommendation:
          unattachedExpenses > 0
            ? 'Hay egresos mayores a $200.000 sin comprobante fiscal adjunto. Revisa con tesorería.'
            : 'Los controles de auditoría interna se encuentran al día.',
      };
    },
  });
}
