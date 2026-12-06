import { gloriaApiFetch } from './dashboardApiService';

/**
 * GET /api/v1/reports/finance/dre?churchId={churchId}&year={year}&month={month}
 *
 * The controller returns the `totalsBySymbol` array, while the published
 * OpenAPI example wraps the same data in a response object. Both shapes are
 * normalized here so the UI always works with one currency summary per item.
 */
export interface ApiDreSummaryBySymbol {
  symbol: string;
  grossRevenue: number;
  netRevenue: number;
  directCosts: number;
  grossProfit: number;
  operationalExpenses: number;
  ministryTransfers: number;
  capexInvestments: number;
  extraordinaryResults: number;
  operationalResult: number;
  netResult: number;
}

export interface ApiDreDocumentedResponse extends ApiDreSummaryBySymbol {
  totalsBySymbol?: ApiDreSummaryBySymbol[];
  year?: number;
  month?: number;
}

export type ApiDrePayload = ApiDreSummaryBySymbol[] | ApiDreDocumentedResponse;

const toNumber = (value: unknown): number => {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const normalizeSummary = (item: Partial<ApiDreSummaryBySymbol>): ApiDreSummaryBySymbol => ({
  symbol: String(item.symbol || '').trim(),
  grossRevenue: toNumber(item.grossRevenue),
  netRevenue: toNumber(item.netRevenue),
  directCosts: toNumber(item.directCosts),
  grossProfit: toNumber(item.grossProfit),
  operationalExpenses: toNumber(item.operationalExpenses),
  ministryTransfers: toNumber(item.ministryTransfers),
  capexInvestments: toNumber(item.capexInvestments),
  extraordinaryResults: toNumber(item.extraordinaryResults),
  operationalResult: toNumber(item.operationalResult),
  netResult: toNumber(item.netResult),
});

/**
 * Normalizes the runtime array and the documented object into one list.
 * Never invents a currency when the payload has no per-symbol summary.
 */
export function normalizeDrePayload(
  payload: ApiDrePayload | null | undefined
): ApiDreSummaryBySymbol[] {
  const rows = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.totalsBySymbol)
      ? payload.totalsBySymbol
      : [];

  return rows
    .filter((item): item is ApiDreSummaryBySymbol => Boolean(item && typeof item === 'object'))
    .map((item) => normalizeSummary(item))
    .filter((item) => item.symbol.length > 0);
}

export const DreReportApiService = {
  async getReport(
    churchId: string,
    year: number,
    month: number
  ): Promise<ApiDreSummaryBySymbol[]> {
    const params = new URLSearchParams({
      churchId,
      year: String(year),
      month: String(month),
    });

    const payload = await gloriaApiFetch<ApiDrePayload>(
      `/api/v1/reports/finance/dre?${params.toString()}`
    );

    return normalizeDrePayload(payload);
  },

  async requestPdfEmail(
    churchId: string,
    year: number,
    month: number
  ): Promise<{ message: string }> {
    const params = new URLSearchParams({
      churchId,
      year: String(year),
      month: String(month),
    });

    return gloriaApiFetch<{ message: string }>(
      `/api/v1/reports/finance/dre/pdf?${params.toString()}`
    );
  },
};
