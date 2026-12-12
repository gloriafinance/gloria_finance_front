/**
 * Financial month period control API.
 * - GET /api/v1/finance/consolidate/?year={year}
 * - PATCH /api/v1/finance/consolidate/
 */
import { gloriaApiFetch } from './dashboardApiService';

export type FinancialMonthAction = 'close' | 'open';

export interface FinancialMonthApiRecord {
  financialMonthId: string;
  churchId: string;
  month: number;
  year: number;
  closed: boolean;
  closedAt?: string;
  closedBy?: string;
}

export interface UpdateFinancialMonthRequest {
  action: FinancialMonthAction;
  month: number;
  year: number;
  churchId: string;
  closedBy: string;
}

const normalizeFinancialMonth = (
  month: Partial<FinancialMonthApiRecord>,
  index: number,
): FinancialMonthApiRecord => ({
  financialMonthId:
    month.financialMonthId || `${month.year ?? 0}-${month.month ?? index + 1}`,
  churchId: month.churchId || '',
  month: Number(month.month ?? index + 1),
  year: Number(month.year ?? new Date().getFullYear()),
  closed: Boolean(month.closed),
  closedAt: month.closedAt,
  closedBy: month.closedBy,
});

export const FinancialMonthsApiService = {
  async getFinancialMonths(year: number): Promise<FinancialMonthApiRecord[]> {
    const params = new URLSearchParams({ year: String(year) });
    const response = await gloriaApiFetch<unknown>(
      `/api/v1/finance/consolidate/?${params.toString()}`,
    );

    const rawMonths = Array.isArray(response)
      ? response
      : response && typeof response === 'object' && 'results' in response
        ? (response as { results?: unknown[] }).results || []
        : [];

    return rawMonths.map((month, index) =>
      normalizeFinancialMonth(
        (month || {}) as Partial<FinancialMonthApiRecord>,
        index,
      ),
    );
  },

  async updateFinancialMonth(
    payload: UpdateFinancialMonthRequest,
  ): Promise<{ message?: string }> {
    return gloriaApiFetch<{ message?: string }>(
      '/api/v1/finance/consolidate/',
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
    );
  },
};
