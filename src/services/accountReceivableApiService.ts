/**
 * Account Receivable API Service
 * Docs: https://api.gloriafinance.com.br/docs#tag/accountreceivable
 * - GET /api/v1/account-receivable
 */
import { gloriaApiFetch } from './dashboardApiService';
import { formatToApiDate } from '../lib/formatters';

export type AccountReceivableStatus =
  | 'PENDING'
  | 'PAID'
  | 'PENDING_ACCEPTANCE'
  | 'DENIED';

export type AccountReceivableType =
  | 'CONTRIBUTION'
  | 'SERVICE'
  | 'INTERINSTITUTIONAL'
  | 'RENTAL'
  | 'LOAN'
  | 'FINANCIAL'
  | 'LEGAL';

export type AccountReceivableDebtorType = 'MEMBER' | 'EXTERNAL';

export interface ApiAccountReceivableDebtor {
  phone?: string;
  debtorType: AccountReceivableDebtorType | string;
  debtorDNI?: string;
  name: string;
  email?: string;
  address?: string;
}

export interface ApiAccountReceivableInstallment {
  installmentId: string;
  amount: number;
  dueDate: string;
  status: 'PENDING' | 'PAID' | 'PARTIAL_PAYMENT' | string;
  paymentDate?: string;
  amountPending?: number;
  amountPaid?: number;
}

export interface ApiAccountReceivableConcept {
  financialConceptId: string;
  name: string;
  description?: string;
  active?: boolean;
  type?: string;
  statementCategory?: string;
  churchId?: string;
  createdAt?: string;
  affectsCashFlow?: boolean;
  affectsResult?: boolean;
  affectsBalance?: boolean;
  isOperational?: boolean;
  isSystem?: boolean;
}

export interface ApiAccountReceivableItem {
  accountReceivableId: string;
  churchId: string;
  description: string;
  type: AccountReceivableType | string;
  status: AccountReceivableStatus | string;
  amountTotal: number;
  amountPaid: number;
  amountPending: number;
  symbol?: string;
  debtor: ApiAccountReceivableDebtor;
  installments: ApiAccountReceivableInstallment[];
  financialConcept?: ApiAccountReceivableConcept;
  createdAt: string;
  updatedAt?: string;
  createdBy?: string;
  aggregateId?: string;
  token?: string;
}

export interface AccountReceivableFilterParams {
  status?: AccountReceivableStatus | '';
  type?: AccountReceivableType | '';
  page?: number;
  perPage?: number;
}

export interface AccountReceivablePaginatedResponse {
  count: number;
  nextPag: number | null;
  results: ApiAccountReceivableItem[];
}

export interface CreateAccountReceivableDebtorInput {
  debtorType: AccountReceivableDebtorType;
  debtorDNI: string;
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface CreateAccountReceivableInstallmentInput {
  amount: number;
  dueDate: string; // YYYY-MM-DD (backend rejects ISO date-times)
}

export interface CreateAccountReceivablePayload {
  debtor: CreateAccountReceivableDebtorInput;
  churchId: string;
  description: string;
  installments: CreateAccountReceivableInstallmentInput[];
  type: AccountReceivableType;
  financialConceptId: string;
  createdBy: string;
  symbol: string;
  availabilityAccountId: string;
  file?: File;
}

export interface CreateAccountReceivableResponse {
  message: string;
}

export interface PayAccountReceivablePayload {
  accountReceivableId: string;
  installments: Pick<ApiAccountReceivableInstallment, 'installmentId' | 'dueDate'>[];
  availabilityAccountId: string;
  amount: number;
  file?: File;
}

export const AccountReceivableApiService = {
  async pay(payload: PayAccountReceivablePayload): Promise<unknown> {
    const body = new FormData();
    body.append('accountReceivableId', payload.accountReceivableId);
    body.append('installmentId', [...payload.installments].sort((a, b) => a.dueDate.localeCompare(b.dueDate)).map((item) => item.installmentId).join(','));
    body.append('availabilityAccountId', payload.availabilityAccountId);
    body.append('amount', String(payload.amount));
    if (payload.file) body.append('file', payload.file);
    return gloriaApiFetch('/api/v1/account-receivable/pay', { method: 'POST', body });
  },

  /**
   * Lists church accounts receivable from Gloria Finance API.
   * GET /api/v1/account-receivable
   */
  async list(
    filters: AccountReceivableFilterParams = {}
  ): Promise<AccountReceivablePaginatedResponse> {
    const params = new URLSearchParams();

    if (filters.status) {
      params.append('status', filters.status);
    }
    if (filters.type) {
      params.append('type', filters.type);
    }

    const page = filters.page && filters.page > 0 ? filters.page : 1;
    const perPage = filters.perPage && filters.perPage > 0 ? filters.perPage : 10;
    params.append('page', String(page));
    params.append('perPage', String(perPage));

    const qs = params.toString();
    const endpoint = `/api/v1/account-receivable${qs ? `?${qs}` : ''}`;
    const raw = await gloriaApiFetch<AccountReceivablePaginatedResponse>(endpoint);

    const results = Array.isArray(raw?.results) ? raw.results : [];
    return {
      count: typeof raw?.count === 'number' ? raw.count : results.length,
      nextPag: raw?.nextPag ?? null,
      results,
    };
  },

  /**
   * Fetches all matching accounts receivable across pages for filter-accurate KPI summaries.
   * Caps at 20 pages to prevent unbounded requests on very large datasets.
   */
  async listAllForSummary(
    filters: Pick<AccountReceivableFilterParams, 'status' | 'type'> = {}
  ): Promise<{ items: ApiAccountReceivableItem[]; totalCount: number; isComplete: boolean }> {
    const MAX_PAGES = 20;
    const accumulated: ApiAccountReceivableItem[] = [];
    let currentPage = 1;
    let totalCount = 0;
    let hasMore = true;

    while (hasMore && currentPage <= MAX_PAGES) {
      const res = await this.list({
        status: filters.status,
        type: filters.type,
        page: currentPage,
        perPage: 100,
      });

      if (currentPage === 1) {
        totalCount = res.count;
      }

      accumulated.push(...res.results);

      const nextPage = res.nextPag;
      if (
        nextPage !== null &&
        nextPage > currentPage &&
        res.results.length > 0 &&
        accumulated.length < totalCount
      ) {
        currentPage = nextPage;
      } else {
        hasMore = false;
      }
    }

    return {
      items: accumulated,
      totalCount: totalCount || accumulated.length,
      isComplete: accumulated.length >= totalCount,
    };
  },

  /**
   * Creates a new account receivable in Gloria Finance API.
   * POST /api/v1/account-receivable
   */
  async create(
    payload: CreateAccountReceivablePayload
  ): Promise<CreateAccountReceivableResponse> {
    const cleanBody: CreateAccountReceivablePayload = {
      debtor: {
        debtorType: payload.debtor.debtorType,
        debtorDNI: payload.debtor.debtorDNI.trim(),
        name: payload.debtor.name.trim(),
        phone: payload.debtor.phone.trim(),
        email: payload.debtor.email.trim(),
        address: payload.debtor.address.trim(),
      },
      churchId: payload.churchId,
      description: payload.description.trim(),
      installments: payload.installments.map((inst) => ({
        amount: Number(inst.amount),
        // Backend rule "dateFormat" requires strict YYYY-MM-DD; ISO date-times are rejected.
        dueDate: formatToApiDate(inst.dueDate) ?? '',
      })),
      type: payload.type,
      financialConceptId: payload.financialConceptId,
      createdBy: payload.createdBy,
      symbol: payload.symbol,
      availabilityAccountId: payload.availabilityAccountId,
    };

    if (payload.file) {
      const form = new FormData();
      for (const [key, value] of Object.entries(cleanBody)) {
        form.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
      }
      form.append('file', payload.file);
      return gloriaApiFetch<CreateAccountReceivableResponse>('/api/v1/account-receivable', {
        method: 'POST',
        body: form,
      });
    }

    return gloriaApiFetch<CreateAccountReceivableResponse>('/api/v1/account-receivable', {
      method: 'POST',
      body: JSON.stringify(cleanBody),
    });
  },
};
