import { gloriaApiFetch } from './dashboardApiService';
import { formatToApiDate } from '../lib/formatters';
import { buildApiUrl } from '../lib/apiConfig';
import { useAuthStore } from '../store/useAuthStore';

export type CashFlowGroupBy = 'day' | 'week' | 'month';
export interface CashFlowFilters {
  startDate: string; endDate: string; groupBy: CashFlowGroupBy; symbol: string;
  method?: string; availabilityAccountId?: string[]; costCenterId?: string;
  includeProjection?: boolean; projectionBuckets?: number;
}
export interface CashFlowReportResponse {
  summary: { openingBalance: number; entries: number; exits: number; net: number; closingBalance: number };
  series: { period: string; entries: number; exits: number; net: number; runningBalance: number }[];
  projection: { label: string; status: 'available' | 'degraded' | 'unavailable'; message?: string; buckets: { period: string; projectedEntries: number; projectedExits: number; projectedNet: number; projectedBalance: number }[] };
  messages: string[];
}
export interface CashFlowDetail {
  financialRecordId: string; date: string; description?: string; amount: number; flowType: 'entry' | 'exit';
  type: string; status: string; accountName?: string; categoryName?: string; voucher?: string;
}
export interface CashFlowDetailsResponse { startDate: string; endDate: string; details: CashFlowDetail[] }

export function buildCashFlowQuery(filters: CashFlowFilters): string {
  const params = new URLSearchParams();
  params.set('startDate', formatToApiDate(filters.startDate) || '');
  params.set('endDate', formatToApiDate(filters.endDate) || '');
  params.set('groupBy', filters.groupBy);
  params.set('symbol', filters.symbol);
  if (filters.method) params.set('method', filters.method);
  if (filters.costCenterId) params.set('costCenterId', filters.costCenterId);
  filters.availabilityAccountId?.forEach((id) => params.append('availabilityAccountId', id));
  if (filters.includeProjection) {
    params.set('includeProjection', 'true');
    params.set('projectionBuckets', String(filters.projectionBuckets));
  }
  return params.toString();
}
export type CashFlowExportFormat = 'csv' | 'pdf';

async function exportCashFlow(filters: CashFlowFilters, format: CashFlowExportFormat): Promise<{ blob: Blob; fileName: string }> {
  const params = new URLSearchParams(buildCashFlowQuery(filters));
  params.set('format', format);
  const url = buildApiUrl(`/api/v1/reports/cash-flow/export?${params}`);
  const request = () => {
    const token = useAuthStore.getState().token;
    return fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  };
  let response = await request();
  if (response.status === 401 && await useAuthStore.getState().refreshSessionToken()) {
    response = await request();
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const message = typeof body?.message === 'string' ? body.message :
      body && typeof body === 'object' ? Object.values(body).map((value) => typeof value === 'object' && value !== null && 'message' in value ? String(value.message) : '').filter(Boolean).join('; ') : '';
    throw new Error(message || `HTTP ${response.status}`);
  }
  const disposition = response.headers.get('content-disposition') || '';
  const match = disposition.match(/filename="([^"\r\n]+)"|filename=([^;\s]+)/i);
  const fileName = (match?.[1] || match?.[2] || `cash-flow.${format}`).split(/[\\/]/).pop() || `cash-flow.${format}`;
  return { blob: await response.blob(), fileName };
}

export const CashFlowApiService = {
  export: exportCashFlow,
  report: (filters: CashFlowFilters) => gloriaApiFetch<CashFlowReportResponse>(`/api/v1/reports/cash-flow?${buildCashFlowQuery(filters)}`),
  details: (filters: CashFlowFilters) => gloriaApiFetch<CashFlowDetailsResponse>(`/api/v1/reports/cash-flow/details?${buildCashFlowQuery(filters)}`),
};
