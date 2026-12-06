import { gloriaApiFetch } from './dashboardApiService';

export interface IncomeStatementSummary {
  revenue: number; cogs: number; grossProfit: number; operatingExpenses: number; operatingIncome: number;
  capitalExpenditures: number; otherIncome: number; otherExpenses: number; otherNet: number;
  reversalAdjustments: number; totalIncome: number; totalExpenses: number; netIncome: number;
}
export interface IncomeStatementCostCenter {
  costCenter: { costCenterId: string; costCenterName: string };
  symbol: string;
  year: number;
  month: number;
  total: number;
}
export interface IncomeStatementResponse {
  period: { year: number; month?: number };
  summary: { symbol: string; summary: IncomeStatementSummary }[];
  breakdown: { symbol: string; breakdown: { category: string; income: number; expenses: number; net: number }[] }[];
  cashFlowSnapshot?: { costCenters?: { costCenters: IncomeStatementCostCenter[]; totals: { symbol: string; total: number }[] } };
}
export const IncomeStatementApiService = {
  getReport(churchId: string, year: number, month?: number): Promise<IncomeStatementResponse> {
    const params = new URLSearchParams({ churchId, year: String(year) });
    if (month !== undefined) params.set('month', String(month));
    return gloriaApiFetch(`/api/v1/reports/finance/income-statement?${params}`);
  },
};
