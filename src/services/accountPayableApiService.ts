/**
 * Account Payable API Service
 * Docs: https://api.gloriafinance.com.br/docs#tag/AccountPayable
 * - GET /api/v1/account-payable
 *
 * The list endpoint is scoped by the authenticated church and only exposes a
 * server-side `status` filter, so pagination and text search are resolved on
 * the client over the returned collection.
 */
import { gloriaApiFetch } from './dashboardApiService';
import { formatToApiDate } from '../lib/formatters';

export type AccountPayableStatus = 'PENDING' | 'PARTIAL' | 'PAID';

export type AccountPayableDocumentType =
  | 'INVOICE'
  | 'RECEIPT'
  | 'CONTRACT'
  | 'OTHER';

export interface ApiAccountPayableSupplier {
  supplierId?: string;
  name: string;
  dni?: string;
  type?: string;
  phone?: string;
  email?: string;
  address?: {
    street?: string;
    number?: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
}

export interface ApiAccountPayableTaxDocument {
  type?: AccountPayableDocumentType | string;
  number?: string;
  date?: string;
  issueDate?: string;
}

export interface ApiAccountPayableInstallment {
  installmentId: string;
  amount: number;
  dueDate: string;
  status: 'PENDING' | 'PARTIAL_PAYMENT' | 'PAID' | string;
  paymentDate?: string;
  amountPending?: number;
  amountPaid?: number;
}

export interface ApiAccountPayableConcept {
  financialConceptId?: string;
  name: string;
  type?: string;
}

export interface ApiAccountPayableItem {
  accountPayableId: string;
  churchId?: string;
  description: string;
  amountTotal: number;
  amountPaid: number;
  amountPending: number;
  symbol?: string;
  status: AccountPayableStatus | string;
  supplier: ApiAccountPayableSupplier | null;
  supplierId?: string;
  installments: ApiAccountPayableInstallment[];
  taxDocument?: ApiAccountPayableTaxDocument | null;
  dueDate?: string;
  costCenterId?: string;
  costCenterName?: string;
  financialConcept?: ApiAccountPayableConcept | null;
  createdAt: string;
  updatedAt?: string;
  createdBy?: string;
  file?: string | null;
}

export interface AccountPayableFilterParams {
  status?: AccountPayableStatus | '';
}

export interface AccountPayableListResponse {
  count: number;
  nextPag: number | null;
  results: ApiAccountPayableItem[];
}

export type AccountPayableTaxStatus =
  | 'TAXED'
  | 'EXEMPT'
  | 'SUBSTITUTION'
  | 'NOT_APPLICABLE';

export interface CreateAccountPayableInstallmentInput {
  amount: number;
  dueDate: string; // YYYY-MM-DD
}

export interface CreateAccountPayableInput {
  supplierId: string;
  churchId: string;
  description: string;
  amountTotal: number;
  taxDocument: {
    type: AccountPayableDocumentType;
    number: string;
    date: string; // YYYY-MM-DD
  };
  installments: CreateAccountPayableInstallmentInput[];
  taxMetadata?: {
    status?: AccountPayableTaxStatus;
  };
  createdBy: string;
  symbol: string;
}

export interface CreateAccountPayableResponse {
  message: string;
}

export interface PayAccountPayableInput {
  accountPayableId: string;
  /** The controller derives `installmentIds` from this comma-separated string. */
  installmentIds: string[];
  availabilityAccountId: string;
  costCenterId: string;
  amount: number;
  file?: File;
}

export interface PayAccountPayableResponse {
  message: string;
}

type UnknownRecord = Record<string, any>;

const toNumber = (value: unknown, fallback = 0): number => {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value.replace(',', '.'));
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
};

const toStringValue = (value: unknown, fallback = ''): string => {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return fallback;
};

const isPlainObject = (value: unknown): value is UnknownRecord =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const toArray = (value: unknown): UnknownRecord[] => {
  if (Array.isArray(value)) return value.filter(isPlainObject);
  if (isPlainObject(value)) return Object.values(value).filter(isPlainObject);
  return [];
};

const hashString = (value: string): string => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
};

const unwrapItem = (raw: UnknownRecord): UnknownRecord => {
  const candidate =
    raw.accountPayable ??
    raw.payable ??
    raw.item ??
    raw.record ??
    raw.data;
  return isPlainObject(candidate) ? candidate : raw;
};

const extractResults = (raw: any): UnknownRecord[] => {
  if (Array.isArray(raw)) return raw.filter(isPlainObject);

  if (
    isPlainObject(raw) &&
    (raw.accountPayableId ||
      raw.payableId ||
      (raw.description &&
        (raw.amountTotal !== undefined || raw.amount !== undefined)))
  ) {
    return [raw];
  }

  const singleCandidates = [raw?.data, raw?.result, raw?.payload, raw?.accountPayable];
  for (const candidate of singleCandidates) {
    if (
      isPlainObject(candidate) &&
      (candidate.accountPayableId ||
        candidate.payableId ||
        (candidate.description &&
          (candidate.amountTotal !== undefined || candidate.amount !== undefined)))
    ) {
      return [candidate];
    }
  }

  const candidates = [
    raw?.results,
    raw?.result,
    raw?.rows,
    raw?.list,
    raw?.records,
    raw?.items,
    raw?.accountPayables,
    raw?.content,
    raw?.payload,
    raw?.data,
    raw?.results?.data,
    raw?.results?.items,
    raw?.results?.rows,
    raw?.result?.data,
    raw?.result?.items,
    raw?.data?.results,
    raw?.data?.items,
    raw?.data?.rows,
    raw?.data?.list,
    raw?.data?.records,
    raw?.data?.content,
    raw?.payload?.results,
    raw?.payload?.items,
    raw?.payload?.data,
  ];

  for (const candidate of candidates) {
    const list = toArray(candidate);
    if (list.length > 0) return list;
  }

  return [];
};

function normalizeSupplier(raw: UnknownRecord): ApiAccountPayableSupplier | null {
  const source =
    raw.supplier ??
    raw.supplierData ??
    raw.supplierInfo ??
    raw.provider ??
    raw.creditor ??
    (Array.isArray(raw.suppliers) ? raw.suppliers[0] : undefined);

  if (typeof source === 'string') {
    const directName =
      toStringValue(raw.supplierName) ||
      toStringValue(raw.providerName) ||
      toStringValue(raw.creditorName);
    if (!source.trim() && !directName) return null;
    return {
      name: directName || source,
      supplierId:
        toStringValue(raw.supplierId) ||
        toStringValue(raw.providerId) ||
        toStringValue(raw.creditorId) ||
        undefined,
    };
  }

  if (isPlainObject(source)) {
    const supplier = source as UnknownRecord;
    return {
      supplierId:
        toStringValue(supplier.supplierId) ||
        toStringValue(supplier.id) ||
        toStringValue(supplier._id) ||
        toStringValue(supplier.uuid) ||
        toStringValue(raw.supplierId) ||
        toStringValue(raw.providerId) ||
        toStringValue(raw.creditorId) ||
        undefined,
      name:
        toStringValue(supplier.name) ||
        toStringValue(supplier.tradeName) ||
        toStringValue(supplier.legalName) ||
        toStringValue(supplier.companyName) ||
        toStringValue(raw.supplierName) ||
        toStringValue(raw.providerName) ||
        toStringValue(raw.creditorName) ||
        '—',
      dni:
        toStringValue(supplier.dni) ||
        toStringValue(supplier.document) ||
        toStringValue(supplier.cnpj) ||
        toStringValue(supplier.taxId) ||
        toStringValue(supplier.supplierDNI) ||
        toStringValue(raw.supplierDNI) ||
        undefined,
      type:
        toStringValue(supplier.type) ||
        toStringValue(supplier.supplierType) ||
        toStringValue(raw.supplierType) ||
        undefined,
      phone:
        toStringValue(supplier.phone) ||
        toStringValue(supplier.supplierPhone) ||
        toStringValue(raw.supplierPhone) ||
        undefined,
      email: toStringValue(supplier.email) || undefined,
      address:
        supplier.address && typeof supplier.address === 'object'
          ? (supplier.address as ApiAccountPayableSupplier['address'])
          : undefined,
    };
  }

  const fallbackName =
    toStringValue(raw.supplierName) ||
    toStringValue(raw.providerName) ||
    toStringValue(raw.creditorName);
  if (!fallbackName) return null;

  return {
    name: fallbackName,
    supplierId:
      toStringValue(raw.supplierId) ||
      toStringValue(raw.providerId) ||
      toStringValue(raw.creditorId) ||
      undefined,
  };
}

function normalizeInstallments(raw: UnknownRecord): ApiAccountPayableInstallment[] {
  const source =
    raw.installments ??
    raw.installment ??
    raw.installmentList ??
    raw.installmentSchedule ??
    raw.quotes ??
    raw.schedules ??
    raw.payments;
  const list = toArray(source);
  if (list.length === 0) return [];

  return list.map((entry: UnknownRecord, index: number) => {
    const amount = toNumber(
      entry?.amount ?? entry?.amountTotal ?? entry?.totalAmount ?? entry?.value ?? entry?.total
    );
    const status = toStringValue(
      entry?.status ?? entry?.paymentStatus ?? entry?.situation,
      'PENDING'
    ).toUpperCase();
    const isPaid = status === 'PAID';
    const rawPaid = entry?.amountPaid ?? entry?.paidAmount;
    const rawPending = entry?.amountPending ?? entry?.pendingAmount;
    const amountPaid = isPaid
      ? rawPaid !== undefined
        ? toNumber(rawPaid)
        : amount
      : toNumber(rawPaid);
    const amountPending =
      rawPending !== undefined
        ? toNumber(rawPending)
        : Math.max(0, amount - amountPaid);

    return {
      installmentId:
        toStringValue(entry?.installmentId) ||
        toStringValue(entry?.id) ||
        toStringValue(entry?._id) ||
        toStringValue(entry?.uuid) ||
        toStringValue(entry?.key) ||
        `installment-${index + 1}`,
      amount,
      dueDate:
        toStringValue(entry?.dueDate) ||
        toStringValue(entry?.due_date) ||
        toStringValue(entry?.date),
      status,
      paymentDate:
        toStringValue(entry?.paymentDate) ||
        toStringValue(entry?.paidAt) ||
        toStringValue(entry?.payment_date) ||
        undefined,
      amountPaid,
      amountPending,
    };
  });
}

function normalizeTaxDocument(raw: UnknownRecord): ApiAccountPayableTaxDocument | null {
  const source =
    raw.taxDocument ??
    raw.taxDocumentData ??
    raw.fiscalDocument ??
    raw.document ??
    raw.invoice;

  if (typeof source === 'string') {
    if (!source.trim()) return null;
    return { number: source };
  }

  if (!isPlainObject(source)) return null;

  const doc = source;
  const number =
    toStringValue(doc.number) ||
    toStringValue(doc.documentNumber) ||
    toStringValue(doc.invoiceNumber) ||
    toStringValue(doc.nfeNumber);
  const type = toStringValue(doc.type) || toStringValue(doc.documentType);
  const date =
    toStringValue(doc.date) ||
    toStringValue(doc.issueDate) ||
    toStringValue(doc.issuedAt) ||
    toStringValue(doc.emissionDate);

  if (!number && !type && !date) return null;

  return {
    type: type ? type.toUpperCase() : undefined,
    number: number || undefined,
    date: date || undefined,
    issueDate: date || undefined,
  };
}

function normalizeItem(raw: UnknownRecord): ApiAccountPayableItem {
  const source = unwrapItem(raw);
  const installments = normalizeInstallments(source);
  const installmentsTotal = installments.reduce(
    (sum, installment) => sum + installment.amount,
    0
  );
  const installmentsPaid = installments.reduce(
    (sum, installment) => sum + (installment.amountPaid ?? 0),
    0
  );
  const installmentsPending = installments.reduce(
    (sum, installment) => sum + (installment.amountPending ?? 0),
    0
  );

  const amountTotal =
    toNumber(
      source.amountTotal ??
        source.totalAmount ??
        source.amount ??
        source.total ??
        source.value ??
        source.netAmount
    ) || installmentsTotal;
  const amountPaid =
    toNumber(
      source.amountPaid ?? source.paidAmount ?? source.totalPaid
    ) || installmentsPaid;
  const amountPendingRaw =
    source.amountPending ?? source.pendingAmount ?? source.balance ?? source.outstandingAmount;
  const amountPending =
    amountPendingRaw !== undefined
      ? toNumber(amountPendingRaw)
      : installments.length > 0
        ? installmentsPending
        : Math.max(0, amountTotal - amountPaid);

  const conceptSource =
    source.financialConcept ??
    (isPlainObject(source.concept) ? source.concept : null) ??
    source.financialConceptData;

  const description =
    toStringValue(source.description) ||
    (typeof source.concept === 'string' ? source.concept : '') ||
    toStringValue(source.name) ||
    toStringValue(source.title) ||
    toStringValue(source.notes) ||
    '—';

  return {
    accountPayableId:
      toStringValue(source.accountPayableId) ||
      toStringValue(source.payableId) ||
      toStringValue(source.id) ||
      toStringValue(source._id) ||
      toStringValue(source.uuid) ||
      toStringValue(source.key) ||
      `ap-${hashString(JSON.stringify(source))}`,
    churchId: toStringValue(source.churchId) || undefined,
    description,
    amountTotal,
    amountPaid,
    amountPending,
    symbol:
      toStringValue(source.symbol) ||
      toStringValue(source.currency) ||
      toStringValue(source.currencySymbol) ||
      undefined,
    status: toStringValue(
      source.status ?? source.paymentStatus ?? source.situation,
      'PENDING'
    ).toUpperCase(),
    supplier: normalizeSupplier(source),
    supplierId:
      toStringValue(source.supplierId) ||
      toStringValue(source.providerId) ||
      toStringValue(source.creditorId) ||
      normalizeSupplier(source)?.supplierId ||
      undefined,
    installments,
    taxDocument: normalizeTaxDocument(source),
    dueDate:
      toStringValue(source.dueDate) ||
      toStringValue(source.due_date) ||
      toStringValue(source.firstDueDate) ||
      toStringValue(source.nextDueDate) ||
      undefined,
    costCenterId: toStringValue(source.costCenterId) || undefined,
    costCenterName:
      toStringValue(source.costCenterName) ||
      toStringValue(isPlainObject(source.costCenter) ? source.costCenter.name : '') ||
      (typeof source.costCenter === 'string' ? source.costCenter : undefined),
    financialConcept: isPlainObject(conceptSource)
      ? {
          financialConceptId:
            toStringValue(conceptSource.financialConceptId) ||
            toStringValue(conceptSource.id) ||
            undefined,
          name:
            toStringValue(conceptSource.name) ||
            toStringValue(conceptSource.description) ||
            '—',
          type: toStringValue(conceptSource.type) || undefined,
        }
      : null,
    createdAt: toStringValue(source.createdAt) || toStringValue(source.date),
    updatedAt: toStringValue(source.updatedAt) || undefined,
    createdBy:
      toStringValue(source.createdBy) ||
      toStringValue(source.createdByName) ||
      toStringValue(source.userName) ||
      undefined,
    file:
      toStringValue(source.file) ||
      toStringValue(source.voucher) ||
      toStringValue(source.attachment) ||
      toStringValue(source.invoiceFile) ||
      null,
  };
}

export const AccountPayableApiService = {
  /**
   * Creates a new account payable in Gloria Finance API.
   * POST /api/v1/account-payable
   */
  async create(
    input: CreateAccountPayableInput
  ): Promise<CreateAccountPayableResponse> {
    const payload = {
      supplierId: input.supplierId.trim(),
      churchId: input.churchId,
      description: input.description.trim(),
      amountTotal: Number(input.amountTotal),
      taxDocument: {
        type: input.taxDocument.type,
        number: input.taxDocument.number.trim(),
        // Backend date rule: strict YYYY-MM-DD, never ISO date-times.
        date: formatToApiDate(input.taxDocument.date) ?? '',
      },
      installments: input.installments.map((installment) => ({
        amount: Number(installment.amount),
        dueDate: formatToApiDate(installment.dueDate) ?? '',
      })),
      ...(input.taxMetadata?.status
        ? { taxMetadata: { status: input.taxMetadata.status } }
        : {}),
      createdBy: input.createdBy.trim(),
      symbol: input.symbol,
    };

    return gloriaApiFetch<CreateAccountPayableResponse>('/api/v1/account-payable', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Registers the payment of one or more installments of an account payable.
   * POST /api/v1/account-payable/pay
   *
   * The real controller (gloria_finance_api) reads `installmentId` as a
   * comma-separated string and derives `installmentIds` from it. `createdBy`
   * and `churchId` are resolved server-side from the authenticated session.
   * `file` is read from multipart `req.files.file`.
   */
  async pay(input: PayAccountPayableInput): Promise<PayAccountPayableResponse> {
    const form = new FormData();
    form.append('accountPayableId', input.accountPayableId);
    form.append('installmentId', input.installmentIds.join(','));
    form.append('availabilityAccountId', input.availabilityAccountId);
    form.append('costCenterId', input.costCenterId);
    form.append('amount', String(input.amount));
    if (input.file) form.append('file', input.file);

    return gloriaApiFetch<PayAccountPayableResponse>(
      '/api/v1/account-payable/pay',
      { method: 'POST', body: form }
    );
  },

  /**
   * Lists the church accounts payable from Gloria Finance API.
   * GET /api/v1/account-payable?status=PENDING|PARTIAL|PAID
   *
   * The endpoint does not document pagination parameters; when the backend
   * returns `nextPag`, extra pages are requested defensively and deduplicated so
   * the list stays complete without breaking single-page deployments.
   */
  async list(
    filters: AccountPayableFilterParams = {}
  ): Promise<AccountPayableListResponse> {
    const MAX_PAGES = 20;
    const accumulated: ApiAccountPayableItem[] = [];
    const seenIds = new Set<string>();
    let totalCount = 0;
    let currentPage = 1;
    let nextPage: number | null = null;

    do {
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      // Mirror the receivable list contract: the backend accepts page/perPage
      // even though the OpenAPI tag only documents the status filter.
      params.append('page', String(currentPage));
      params.append('perPage', '100');

      const qs = params.toString();
      const endpoint = `/api/v1/account-payable${qs ? `?${qs}` : ''}`;
      let raw: any;
      try {
        raw = await gloriaApiFetch<any>(endpoint);
      } catch (error) {
        if (currentPage > 1) break;
        throw error;
      }

      const resultsRaw = extractResults(raw);

      if (import.meta.env.DEV && currentPage === 1) {
        console.debug('[AccountPayable API] Raw list response:', raw);
      }

      let addedOnThisPage = 0;
      resultsRaw.forEach((rawItem) => {
        const item = normalizeItem(rawItem);
        if (!item.accountPayableId || seenIds.has(item.accountPayableId)) return;
        seenIds.add(item.accountPayableId);
        accumulated.push(item);
        addedOnThisPage += 1;
      });

      if (currentPage === 1 && resultsRaw.length === 0 && isPlainObject(raw)) {
        console.warn(
          '[AccountPayable API] No results array was found in the response. Response keys:',
          Object.keys(raw)
        );
      }

      if (resultsRaw.length > 0 && addedOnThisPage === 0) {
        console.warn(
          '[AccountPayable API] Items were returned but none could be normalized. First item keys:',
          Object.keys(resultsRaw[0] ?? {})
        );
      }

      if (currentPage === 1) {
        const responseCount =
          typeof raw?.count === 'number'
            ? raw.count
            : typeof raw?.totalCount === 'number'
              ? raw.totalCount
              : typeof raw?.data?.count === 'number'
                ? raw.data.count
                : resultsRaw.length;
        totalCount = responseCount;
      }

      nextPage =
        typeof raw?.nextPag === 'number' && raw.nextPag > currentPage
          ? raw.nextPag
          : null;

      // Some deployments omit nextPag while still paginating. Fall back to the
      // reported count so the remaining records are not silently dropped.
      if (!nextPage && accumulated.length < totalCount) {
        nextPage = currentPage + 1;
      }

      if (nextPage && addedOnThisPage === 0) {
        // Pagination parameters are not being honored by the backend.
        nextPage = null;
      }

      currentPage = nextPage ?? currentPage + 1;
    } while (nextPage && currentPage <= MAX_PAGES);

    const result: AccountPayableListResponse = {
      count: Math.max(totalCount, accumulated.length),
      nextPag: nextPage,
      results: accumulated,
    };

    if (import.meta.env.DEV) {
      console.info(
        `[AccountPayable API] Loaded ${result.results.length} payable(s) of ${result.count}.`
      );
    }

    return result;
  },
};
