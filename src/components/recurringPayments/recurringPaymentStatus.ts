import type { BadgeVariant } from '../ui';
import type { Translations } from '../../i18n/translations';
import {
  ApiRecurringPaymentCompetence,
  RecurringPaymentCompetenceStatus,
  RecurringPaymentMethod,
  RecurringPaymentPayOutcome,
} from '../../services/recurringPaymentApiService';

type RecurringMessages = Translations['recurringPayments'];

export function canExecuteStatus(
  status: RecurringPaymentCompetenceStatus | undefined
): boolean {
  return status === 'PENDING' || status === 'UPCOMING';
}

export function canRetryStatus(
  status: RecurringPaymentCompetenceStatus | undefined
): boolean {
  return status === 'FAILED';
}

export function isProcessingStatus(
  status: RecurringPaymentCompetenceStatus | undefined
): boolean {
  return status === 'PROCESSING';
}

export function isBlockedStatus(
  status: RecurringPaymentCompetenceStatus | undefined
): boolean {
  return status === 'BLOCKED';
}

export function isPaidStatus(
  status: RecurringPaymentCompetenceStatus | undefined
): boolean {
  return status === 'PAID';
}

export function monthStatusMeta(
  status: RecurringPaymentCompetenceStatus | undefined,
  tr: RecurringMessages
): { label: string; variant: BadgeVariant } {
  switch (status) {
    case 'PENDING':
      return { label: tr.monthStatusPending, variant: 'purple' };
    case 'UPCOMING':
      return { label: tr.monthStatusUpcoming, variant: 'warning' };
    case 'PROCESSING':
      return { label: tr.monthStatusProcessing, variant: 'info' };
    case 'BLOCKED':
      return { label: tr.monthStatusBlocked, variant: 'warning' };
    case 'FAILED':
      return { label: tr.monthStatusFailed, variant: 'danger' };
    case 'PAID':
      return { label: tr.monthStatusPaid, variant: 'success' };
    case 'INACTIVE':
      return { label: tr.monthStatusInactive, variant: 'neutral' };
    default:
      return { label: tr.monthStatusUnknown, variant: 'neutral' };
  }
}

export function payOutcomeMeta(
  outcome: RecurringPaymentPayOutcome | undefined,
  tr: RecurringMessages
): { label: string; variant: BadgeVariant } {
  switch (outcome) {
    case 'PAID':
    case 'ALREADY_PAID':
      return { label: tr.monthStatusPaid, variant: 'success' };
    case 'PROCESSING':
      return { label: tr.monthStatusProcessing, variant: 'info' };
    case 'BLOCKED':
      return { label: tr.monthStatusBlocked, variant: 'warning' };
    case 'FAILED':
      return { label: tr.monthStatusFailed, variant: 'danger' };
    default:
      return { label: tr.monthStatusUnknown, variant: 'neutral' };
  }
}

export function methodLabel(
  method: RecurringPaymentMethod | undefined,
  tr: RecurringMessages
): string {
  switch (method) {
    case 'PIX':
      return tr.monthMethodPix;
    case 'PIX_QR':
      return tr.monthMethodPixQr;
    case 'BILL':
      return tr.monthMethodBill;
    default:
      return '—';
  }
}

/**
 * The amount that actually matters for this competence: the settled amount
 * first, then the in-flight amount, then the configured fixed amount.
 */
export function effectiveAmount(
  item: ApiRecurringPaymentCompetence
): number | undefined {
  if (typeof item.settlement?.amount === 'number') return item.settlement.amount;
  if (typeof item.currentPayment?.amount === 'number') {
    return item.currentPayment.amount;
  }
  if (item.type === 'FIXED' && typeof item.amount === 'number') {
    return item.amount;
  }
  return undefined;
}
