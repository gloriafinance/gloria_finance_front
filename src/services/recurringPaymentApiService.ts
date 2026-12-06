/**
 * Recurring Payments API Service
 * Docs: https://api.gloriafinance.com.br/docs#tag/RecurringPayment
 *
 * Contract validated against gloria_finance_api:
 * - GET  /api/v1/recurring-payments?competence=YYYY-MM -> RecurringPaymentForCompetence[]
 * - POST /api/v1/recurring-payments                     -> RecurringPaymentConfigurationData
 * - PUT  /api/v1/recurring-payments/:id                 -> RecurringPaymentConfigurationData
 * - POST /api/v1/recurring-payments/:id/pay
 * - POST /api/v1/recurring-payments/:id/pix-qr/decode|pay|status
 * - POST /api/v1/recurring-payments/:id/bill/simulate
 * - POST /api/v1/recurring-payments/:id/bill-payment/status
 *
 * The published OpenAPI example for the list is not reliable; the flat row
 * contract lives in ListRecurringPayments.ts. `bill/simulate` accepts exactly
 * one of `barCode` or `identificationField`, even though the public schema only
 * documents the latter. The configuration methods feed H1 and the execution
 * methods feed the monthly PIX/boleto flow (H2).
 */
import { gloriaApiFetch } from './dashboardApiService';

export type RecurringPaymentType = 'FIXED' | 'VARIABLE';
export type RecurringPaymentStatus = 'ACTIVE' | 'INACTIVE';
export type RecurringPaymentPixKeyType = 'CPF' | 'CNPJ' | 'EMAIL' | 'PHONE' | 'EVP';

export type RecurringPaymentCompetenceStatus =
  | 'PENDING'
  | 'UPCOMING'
  | 'PROCESSING'
  | 'BLOCKED'
  | 'FAILED'
  | 'PAID'
  | 'INACTIVE';

export type RecurringPaymentExecutionStatus =
  | 'PROCESSING'
  | 'BLOCKED'
  | 'FAILED'
  | 'PAID';

export type RecurringPaymentMethod = 'PIX' | 'PIX_QR' | 'BILL';

export type RecurringPaymentPayOutcome =
  | 'PROCESSING'
  | 'BLOCKED'
  | 'FAILED'
  | 'PAID'
  | 'ALREADY_PAID'
  | string;

export const RECURRING_PAYMENT_PIX_KEY_TYPES: RecurringPaymentPixKeyType[] = [
  'CPF',
  'CNPJ',
  'EMAIL',
  'PHONE',
  'EVP',
];

export interface RecurringPaymentPixDestination {
  pixKey: string;
  pixKeyType: RecurringPaymentPixKeyType;
}

export interface RecurringPaymentCurrentPayment {
  competence: string;
  externalReference: string;
  amount?: number;
  paymentMethod?: RecurringPaymentMethod;
  identificationField?: string;
  status?: RecurringPaymentExecutionStatus;
  paymentDate?: string;
  transactionReceiptUrl?: string;
  updatedAt?: string;
}

export interface RecurringPaymentSettlement {
  financialRecordId: string;
  amount: number;
  date: string;
  status: 'CLEARED' | 'RECONCILED' | string;
  availabilityAccountId: string;
  voucher?: string;
}

export interface ApiRecurringPayment {
  recurringPaymentId: string;
  churchId: string;
  financialConceptId: string;
  costCenterId: string;
  name: string;
  type: RecurringPaymentType;
  amount?: number;
  dayOfMonth: number;
  pixDestination?: RecurringPaymentPixDestination;
  status: RecurringPaymentStatus;
  competence?: string;
  competenceStatus?: RecurringPaymentCompetenceStatus;
  currentPayment?: RecurringPaymentCurrentPayment;
  settlement?: RecurringPaymentSettlement;
}

export interface ApiRecurringPaymentCompetence extends ApiRecurringPayment {
  competence: string;
  competenceStatus: RecurringPaymentCompetenceStatus;
}

export interface RecurringPaymentConfigurationPayload {
  name: string;
  financialConceptId: string;
  costCenterId: string;
  type: RecurringPaymentType;
  amount?: number;
  dayOfMonth: number;
  pixDestination?: RecurringPaymentPixDestination;
  status?: RecurringPaymentStatus;
}

export type RecurringPaymentPayMethod =
  | { type: 'PIX'; pixKey: string; pixKeyType: RecurringPaymentPixKeyType }
  | { type: 'PIX_QR'; payload: string }
  | { type: 'BILL'; identificationField: string };

export interface PayRecurringPaymentPayload {
  competence: string;
  amount?: number;
  payment?: RecurringPaymentPayMethod;
  availabilityAccountId?: string;
}

export interface PayRecurringPaymentPixQrPayload {
  competence: string;
  payment: { type: 'PIX_QR'; payload: string };
  availabilityAccountId?: string;
}

export interface RecurringPaymentPayResult {
  status: RecurringPaymentPayOutcome;
  competence: string;
  amount?: number;
  providerValueInCents?: number;
  failureCode?: string;
}

export interface DecodePixQrResult {
  amountInCents: number;
}

export type RecurringPaymentBillSimulationInput =
  | { barCode: string; identificationField?: never }
  | { identificationField: string; barCode?: never };

export interface RecurringPaymentBankSlip {
  identificationField?: string;
  valueInCents?: number;
  originalValueInCents?: number;
  dueDate?: string;
  companyName?: string;
  bank?: string;
  beneficiaryCpfCnpj?: string;
  beneficiaryName?: string;
  allowChangeValue?: boolean;
  minValueInCents?: number;
  maxValueInCents?: number;
  discountValueInCents?: number;
  interestValueInCents?: number;
  fineValueInCents?: number;
  totalDiscountValueInCents?: number;
  totalAdditionalValueInCents?: number;
  isOverdue?: boolean;
}

export interface RecurringPaymentBillSimulation {
  minimumScheduleDate?: string | null;
  feeInCents?: number | null;
  bankSlip?: RecurringPaymentBankSlip | null;
}

export interface RegisterRecurringPaymentPayload {
  competence: string;
  amount?: number;
  paymentDate: string;
  availabilityAccountId: string;
}

export interface RegisterRecurringPaymentResult {
  status: 'PROCESSING' | 'ALREADY_REGISTERED' | string;
  competence: string;
}

export class RecurringPaymentApiError extends Error {
  status?: number;
  code?: string;

  constructor(message: string, options: { status?: number; code?: string } = {}) {
    super(message);
    this.name = 'RecurringPaymentApiError';
    this.status = options.status;
    this.code = options.code;
  }
}

function toRecurringPaymentApiError(error: unknown): RecurringPaymentApiError {
  if (error instanceof RecurringPaymentApiError) return error;

  const status = typeof (error as { status?: unknown })?.status === 'number'
    ? ((error as { status: number }).status)
    : undefined;
  const body = (error as { body?: unknown })?.body;
  const code =
    body && typeof body === 'object' && typeof (body as { code?: unknown }).code === 'string'
      ? (body as { code: string }).code
      : undefined;
  const message =
    error instanceof Error && error.message
      ? error.message
      : 'Recurring payment request failed';

  return new RecurringPaymentApiError(message, { status, code });
}

async function request<T>(endpoint: string, init?: RequestInit): Promise<T> {
  try {
    return await gloriaApiFetch<T>(endpoint, init);
  } catch (error) {
    throw toRecurringPaymentApiError(error);
  }
}

const BASE_PATH = '/api/v1/recurring-payments';

export class RecurringPaymentApiService {
  static list(): Promise<ApiRecurringPayment[]> {
    return request<ApiRecurringPayment[]>(BASE_PATH);
  }

  static listByCompetence(
    competence: string
  ): Promise<ApiRecurringPaymentCompetence[]> {
    return request<ApiRecurringPaymentCompetence[]>(
      `${BASE_PATH}?competence=${encodeURIComponent(competence)}`
    );
  }

  static create(
    payload: RecurringPaymentConfigurationPayload
  ): Promise<ApiRecurringPayment> {
    return request<ApiRecurringPayment>(BASE_PATH, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  static update(
    recurringPaymentId: string,
    payload: RecurringPaymentConfigurationPayload
  ): Promise<ApiRecurringPayment> {
    return request<ApiRecurringPayment>(
      `${BASE_PATH}/${encodeURIComponent(recurringPaymentId)}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      }
    );
  }

  static pay(
    recurringPaymentId: string,
    payload: PayRecurringPaymentPayload
  ): Promise<RecurringPaymentPayResult> {
    return request<RecurringPaymentPayResult>(
      `${BASE_PATH}/${encodeURIComponent(recurringPaymentId)}/pay`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  }

  static payPixQr(
    recurringPaymentId: string,
    payload: PayRecurringPaymentPixQrPayload
  ): Promise<RecurringPaymentPayResult> {
    return request<RecurringPaymentPayResult>(
      `${BASE_PATH}/${encodeURIComponent(recurringPaymentId)}/pix-qr/pay`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  }

  static decodePixQr(
    recurringPaymentId: string,
    payload: { availabilityAccountId: string; payload: string }
  ): Promise<DecodePixQrResult> {
    return request<DecodePixQrResult>(
      `${BASE_PATH}/${encodeURIComponent(recurringPaymentId)}/pix-qr/decode`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  }

  static reconcilePixQr(
    recurringPaymentId: string,
    competence: string
  ): Promise<RecurringPaymentPayResult> {
    return request<RecurringPaymentPayResult>(
      `${BASE_PATH}/${encodeURIComponent(recurringPaymentId)}/pix-qr/status`,
      {
        method: 'POST',
        body: JSON.stringify({ competence }),
      }
    );
  }

  static simulateBill(
    recurringPaymentId: string,
    input: RecurringPaymentBillSimulationInput
  ): Promise<RecurringPaymentBillSimulation> {
    return request<RecurringPaymentBillSimulation>(
      `${BASE_PATH}/${encodeURIComponent(recurringPaymentId)}/bill/simulate`,
      {
        method: 'POST',
        body: JSON.stringify(input),
      }
    );
  }

  static reconcileBill(
    recurringPaymentId: string,
    competence: string
  ): Promise<RecurringPaymentPayResult> {
    return request<RecurringPaymentPayResult>(
      `${BASE_PATH}/${encodeURIComponent(recurringPaymentId)}/bill-payment/status`,
      {
        method: 'POST',
        body: JSON.stringify({ competence }),
      }
    );
  }

  static registerPayment(
    recurringPaymentId: string,
    payload: RegisterRecurringPaymentPayload,
    file?: File | null
  ): Promise<RegisterRecurringPaymentResult> {
    const formData = new FormData();
    formData.append('competence', payload.competence);
    if (payload.amount !== undefined) {
      formData.append('amount', String(payload.amount));
    }
    formData.append('paymentDate', payload.paymentDate);
    formData.append('availabilityAccountId', payload.availabilityAccountId);
    if (file) formData.append('file', file);

    return request<RegisterRecurringPaymentResult>(
      `${BASE_PATH}/${encodeURIComponent(recurringPaymentId)}/register-payment`,
      {
        method: 'POST',
        body: formData,
      }
    );
  }
}
