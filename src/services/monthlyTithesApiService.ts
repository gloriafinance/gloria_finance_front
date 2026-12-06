import { gloriaApiFetch } from './dashboardApiService';

export interface MonthlyTitheRecord {
  amount: number;
  date: string;
  description?: string;
  availabilityAccountName?: string;
  availabilityAccountType?: string;
  symbol?: string;
}
export interface MonthlyTithesResponse {
  records: MonthlyTitheRecord[];
  totals: { symbol: string; total: number }[];
}
export const MonthlyTithesApiService = {
  getReport(churchId: string, year: number, month: number): Promise<MonthlyTithesResponse> {
    const params = new URLSearchParams({ churchId, year: String(year), month: String(month) });
    return gloriaApiFetch(`/api/v1/reports/finance/monthly-tithes?${params}`);
  },
};
