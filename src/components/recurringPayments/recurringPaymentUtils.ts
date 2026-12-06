import { CurrencyFormatter } from '../../lib/formatters';
import {
  ApiRecurringPayment,
  RecurringPaymentApiError,
  RecurringPaymentConfigurationPayload,
  RecurringPaymentPixKeyType,
  RecurringPaymentStatus,
  RecurringPaymentType,
} from '../../services/recurringPaymentApiService';

export type RecurringPaymentStatusFilter = RecurringPaymentStatus | 'ALL';
export type RecurringPaymentTypeFilter = RecurringPaymentType | 'ALL';

export interface RecurringPaymentsFiltersState {
  search: string;
  status: RecurringPaymentStatusFilter;
  type: RecurringPaymentTypeFilter;
}

export const EMPTY_RECURRING_PAYMENTS_FILTERS: RecurringPaymentsFiltersState = {
  search: '',
  status: 'ALL',
  type: 'ALL',
};

/** Builds the money input string (digits in cents) from the configured amount. */
export function toMoneyInputValue(amount: number | undefined, symbol: string): string {
  if (amount === undefined || !Number.isFinite(amount) || amount <= 0) return '';
  return CurrencyFormatter.formatInput(String(Math.round(amount * 100)), symbol);
}

/**
 * Reuses the stored configuration for lifecycle updates (activate/deactivate)
 * without re-typing it. `VARIABLE` never carries `amount`; `pixDestination`
 * travels only when it exists, so omitting it clears it on the API.
 */
export function buildRecurringPaymentPayload(
  item: ApiRecurringPayment,
  overrides: Partial<RecurringPaymentConfigurationPayload> = {}
): RecurringPaymentConfigurationPayload {
  return {
    name: item.name,
    financialConceptId: item.financialConceptId,
    costCenterId: item.costCenterId,
    type: item.type,
    ...(item.type === 'FIXED' && item.amount !== undefined
      ? { amount: item.amount }
      : {}),
    dayOfMonth: item.dayOfMonth,
    ...(item.pixDestination ? { pixDestination: item.pixDestination } : {}),
    status: item.status,
    ...overrides,
  };
}

/** The admin summary only commits fixed active amounts; variable ones are unknown. */
export function sumActiveFixedMonthly(items: ApiRecurringPayment[]): number {
  return items.reduce((total, item) => {
    if (item.type !== 'FIXED' || item.status !== 'ACTIVE') return total;
    return total + (typeof item.amount === 'number' ? item.amount : 0);
  }, 0);
}

export function matchesRecurringPaymentFilters(
  item: ApiRecurringPayment,
  filters: RecurringPaymentsFiltersState
): boolean {
  if (filters.status !== 'ALL' && item.status !== filters.status) return false;
  if (filters.type !== 'ALL' && item.type !== filters.type) return false;

  const term = filters.search.trim().toLowerCase();
  if (!term) return true;
  return item.name.toLowerCase().includes(term);
}

export function getRecurringPaymentErrorDetails(error: unknown): {
  status?: number;
  code?: string;
} {
  if (error instanceof RecurringPaymentApiError) {
    return { status: error.status, code: error.code };
  }
  return {};
}

export function pixKeyInputMode(
  type: RecurringPaymentPixKeyType | ''
): 'numeric' | 'email' | 'text' {
  if (type === 'CPF' || type === 'CNPJ' || type === 'PHONE') return 'numeric';
  if (type === 'EMAIL') return 'email';
  return 'text';
}
