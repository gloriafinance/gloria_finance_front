/**
 * HTTP Client and API Service for Gloria Finance (https://api.gloriafinance.com.br/docs)
 * Clean separation of concerns: Handles JWT Bearer injection, refresh token retry, and typed responses.
 */
import { useAuthStore } from '../store/useAuthStore';
import { buildApiUrl } from '../lib/apiConfig';
import type {
  ApiCostCenter,
  CreateApiCostCenterRequest,
  FinancialConceptPix,
  FilterFinancialConceptRequest,
  SaveFinancialConceptRequest,
  UpdateApiCostCenterRequest,
} from '../types/gloria';

export interface ApiFetchOptions extends RequestInit {
  requiresAuth?: boolean;
}

/**
 * Resolves a voucher path (e.g. "2026/10/43469566-8b3a-473d-aedf-ef0f56bb813d.jpeg")
 * to its accessible API URL or storage endpoint.
 */
export function resolveVoucherUrl(voucherPath?: string | null): string | null {
  if (!voucherPath || typeof voucherPath !== 'string') return null;

  const trimmed = voucherPath.trim();
  if (!trimmed) return null;

  // Already a full URL or data URI
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed;
  }

  // Relative path or S3/Storage key: Proxy through server proxy route /api/v1/voucher/*
  // or direct backend API endpoint
  const cleanPath = trimmed.startsWith('/') ? trimmed.slice(1) : trimmed;
  return buildApiUrl(`/api/v1/voucher/${cleanPath}`);
}

function collectApiErrorMessages(
  value: unknown,
  messages: string[],
  seen: Set<string>
): void {
  if (!value) return;

  if (typeof value === 'string') {
    const message = value.trim();
    if (message && !seen.has(message)) {
      seen.add(message);
      messages.push(message);
    }
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item) => collectApiErrorMessages(item, messages, seen));
    return;
  }

  if (typeof value !== 'object') return;

  const record = value as Record<string, unknown>;

  if (typeof record.message === 'string') {
    collectApiErrorMessages(record.message, messages, seen);
  }
  if (typeof record.msg === 'string') {
    collectApiErrorMessages(record.msg, messages, seen);
  }

  Object.entries(record).forEach(([key, child]) => {
    if (['message', 'msg', 'rule', 'code', 'status'].includes(key)) return;
    collectApiErrorMessages(child, messages, seen);
  });
}

export function extractApiErrorMessage(
  body: unknown,
  fallback: string
): string {
  const messages: string[] = [];
  collectApiErrorMessages(body, messages, new Set<string>());
  return messages.length > 0 ? messages.join(' · ') : fallback;
}

export async function gloriaApiFetch<T = any>(
  endpoint: string,
  options: ApiFetchOptions = {}
): Promise<T> {
  const { requiresAuth = true, headers: customHeaders = {}, ...rest } = options;
  const token = useAuthStore.getState().token;

  // If body is FormData, browser will automatically set boundary and multipart/form-data.
  const isFormData = typeof FormData !== 'undefined' && rest.body instanceof FormData;
  const hasBody = rest.body !== undefined && rest.body !== null;

  // Sending Content-Type: application/json on a body-less request (notably
  // DELETE) makes the API try to parse an empty body and reject it with
  // "Invalid JSON" without CORS headers. Only announce JSON when there is one.
  const headers: Record<string, string> = {
    ...(isFormData || !hasBody ? {} : { 'Content-Type': 'application/json' }),
    ...(customHeaders as Record<string, string>),
  };

  if (requiresAuth && token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const url = buildApiUrl(endpoint);

  let response = await fetch(url, {
    headers,
    ...rest,
  });

  if (response.status === 401 && requiresAuth) {
    const refreshed = await useAuthStore.getState().refreshSessionToken();
    if (refreshed) {
      const newToken = useAuthStore.getState().token;
      if (newToken) {
        headers['Authorization'] = `Bearer ${newToken}`;
      }
      response = await fetch(url, {
        headers,
        ...rest,
      });
    }
  }

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const err = new Error(
      extractApiErrorMessage(
        errorBody,
        `Error en llamada a Gloria API (${response.status})`
      )
    );
    (err as any).status = response.status;
    (err as any).body = errorBody;
    throw err;
  }

  return response.json();
}

/**
 * Typed API interfaces for Dashboard endpoints according to Gloria Finance OpenAPI
 */

// GET /api/v1/bank/list/{churchId}
export interface ApiBankAccount {
  bankId?: string;
  aggregateId?: string;
  name: string;
  accountType?: 'CURRENT' | 'SAVINGS' | 'CASH' | string;
  tag?: string;
  active: boolean;
  provider?: 'ASAAS' | string;
  addressInstancePayment?: string;
  bankInstruction?: {
    codeBank?: string;
    agency?: string;
    account?: string;
  };
  churchId?: string;
  balance?: number;
}

// GET /api/v1/finance/configuration/availability-account/{churchId}
export interface ApiAvailabilityAccount {
  availabilityAccountId: string;
  churchId: string;
  accountName: string;
  balance: number;
  active: boolean;
  accountType: 'BANK' | 'CASH' | 'WALLET' | 'INVESTMENT' | string;
  lastUpdate: string | null;
  createdAt?: string;
  symbol: string;
  source?: {
    id?: string;
    accountType?: string;
    active?: boolean;
    bankId?: string;
    name?: string;
    tag?: string;
    addressInstancePayment?: string;
    bankInstruction?: {
      codeBank?: string;
      agency?: string;
      account?: string;
    };
    churchId?: string;
  } | null;
}

// POST /api/v1/finance/configuration/availability-account
// Nota: `availabilityAccountId` se omite a propósito; el identificador lo
// asigna el backend al crear.
export interface CreateApiAvailabilityAccountRequest {
  churchId: string;
  accountName: string;
  active: boolean;
  accountType: 'BANK' | 'CASH' | 'WALLET' | 'INVESTMENT';
  symbol: string;
  balance: number;
  /** Bank id for BANK accounts (required by the API). */
  source?: string;
}

// PUT /api/v1/finance/configuration/availability-account/{availabilityAccountId}
export interface UpdateApiAvailabilityAccountRequest {
  availabilityAccountId: string;
  churchId: string;
  accountName: string;
  active: boolean;
}

// GET /api/v1/account-payable/dashboard-data
export interface ApiPayablesDashboard {
  accountPayables?: Array<{
    accountPayableId?: string;
    id?: string;
    description: string;
    amount: number;
    dueDate?: string;
    status: string;
    supplier?: string;
  }>;
  total?: number;
  totalPayableAmount?: number;
  pendingCount?: number;
  recentPayables?: Array<{
    id: string;
    description: string;
    amount: number;
    dueDate: string;
    status: string;
    supplier?: string;
  }>;
}

// GET /api/v1/account-receivable/dashboard-data
export interface ApiReceivableLoan {
  accountReceivableId: string;
  amountPaid: number;
  amountPending: number;
  amountTotal: number;
  createdAt: string;
  description: string;
  status: 'PENDING' | 'PAID' | string;
  symbol: string;
  debtorName: string;
}

export interface ApiReceivablesDashboard {
  loans?: ApiReceivableLoan[];
  total?: number;
  totalReceivableAmount?: number;
  receivedThisMonth?: number;
  pendingCount?: number;
  confirmedCount?: number;
  recentReceivables?: Array<{
    id: string;
    description: string;
    amount: number;
    dueDate: string;
    status: string;
    member?: string;
  }>;
}

// GET /api/v1/reports/finance/dre?churchId={churchId}&year={year}&month={month}
export interface ApiDreReport {
  summary?: {
    revenue?: number;
    operatingExpenses?: number;
    grossProfit?: number;
    netIncome?: number;
  };
  totalRevenue?: number;
  totalExpenses?: number;
  netResult?: number;
}

export const DashboardApiService = {
  // 1. Fetch Banks (GET /api/v1/bank/list/{churchId})
  async getBankAccounts(churchId: string): Promise<ApiBankAccount[]> {
    return gloriaApiFetch<ApiBankAccount[]>(`/api/v1/bank/list/${churchId}`);
  },

  // 2. Fetch Availability Accounts & Real Balances (GET /api/v1/finance/configuration/availability-account/{churchId})
  async getAvailabilityAccounts(churchId: string): Promise<ApiAvailabilityAccount[]> {
    return gloriaApiFetch<ApiAvailabilityAccount[]>(
      `/api/v1/finance/configuration/availability-account/${churchId}`
    );
  },

  async createAvailabilityAccount(
    payload: CreateApiAvailabilityAccountRequest
  ): Promise<{ message?: string }> {
    return gloriaApiFetch<{ message?: string }>(
      '/api/v1/finance/configuration/availability-account',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  },

  async updateAvailabilityAccount(
    payload: UpdateApiAvailabilityAccountRequest
  ): Promise<{ message?: string }> {
    return gloriaApiFetch<{ message?: string }>(
      `/api/v1/finance/configuration/availability-account/${encodeURIComponent(
        payload.availabilityAccountId
      )}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      }
    );
  },

  async deleteAvailabilityAccount(
    availabilityAccountId: string
  ): Promise<{ message?: string }> {
    return gloriaApiFetch<{ message?: string }>(
      `/api/v1/finance/configuration/availability-account/${encodeURIComponent(
        availabilityAccountId
      )}`,
      { method: 'DELETE' }
    );
  },

  // 3. Fetch Accounts Payable Dashboard (GET /api/v1/account-payable/dashboard-data)
  async getPayablesDashboard(): Promise<ApiPayablesDashboard> {
    return gloriaApiFetch<ApiPayablesDashboard>('/api/v1/account-payable/dashboard-data');
  },

  // 4. Fetch Accounts Receivable Dashboard (GET /api/v1/account-receivable/dashboard-data)
  async getReceivablesDashboard(): Promise<ApiReceivablesDashboard> {
    return gloriaApiFetch<ApiReceivablesDashboard>('/api/v1/account-receivable/dashboard-data');
  },

  // 2.1 Fetch Financial Concepts (GET /api/v1/finance/configuration/financial-concepts/{churchId})
    // 2.2 Fetch Cost Centers (GET /api/v1/finance/configuration/cost-center/{churchId})
  async getCostCenters(churchId: string): Promise<ApiCostCenter[]> {
    return gloriaApiFetch<ApiCostCenter[]>(
      `/api/v1/finance/configuration/cost-center/${churchId}`
    );
  },

  async createCostCenter(
    payload: CreateApiCostCenterRequest
  ): Promise<{ message?: string }> {
    return gloriaApiFetch<{ message?: string }>(
      '/api/v1/finance/configuration/cost-center',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  },

  async updateCostCenter(payload: UpdateApiCostCenterRequest): Promise<unknown> {
    return gloriaApiFetch<unknown>(
      '/api/v1/finance/configuration/cost-center',
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      }
    );
  },

  async getFinancialConcepts(
    churchId: string,
    filters: FilterFinancialConceptRequest = {}
  ): Promise<any[]> {
    const params = new URLSearchParams();
    if (filters.type) params.set('type', filters.type);
    if (filters.statementCategory) {
      params.set('statementCategory', filters.statementCategory);
    }
    const query = params.toString();
    return gloriaApiFetch<any[]>(
      `/api/v1/finance/configuration/financial-concepts/${churchId}${query ? `?${query}` : ''}`
    );
  },

  async saveFinancialConcept(payload: SaveFinancialConceptRequest): Promise<unknown> {
    return gloriaApiFetch<unknown>(
      '/api/v1/finance/configuration/financial-concepts',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  },

  async createStaticFinancialConceptPix(
    financialConceptId: string
  ): Promise<FinancialConceptPix> {
    return gloriaApiFetch<FinancialConceptPix>(
      '/api/v1/finance/configuration/financial-concepts/create-static-pix',
      {
        method: 'POST',
        body: JSON.stringify({ financialConceptId }),
      }
    );
  },

  // 5. Fetch DRE Report for the current period (GET /api/v1/reports/finance/dre)
  async getDreReport(churchId: string, year: number, month: number): Promise<ApiDreReport> {
    return gloriaApiFetch<ApiDreReport>(
      `/api/v1/reports/finance/dre?churchId=${churchId}&year=${year}&month=${month}`
    );
  },
};
