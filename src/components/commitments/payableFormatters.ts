import { BadgeVariant } from '../ui';
import { Translations } from '../../i18n/translations';
import {
  AccountPayableDocumentType,
  ApiAccountPayableInstallment,
  ApiAccountPayableItem,
} from '../../services/accountPayableApiService';
import { isSameCurrency } from '../../lib/formatters';

type PayableTranslations = Translations['commitments']['payables'];

const todayAsApiDate = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const isInstallmentPaid = (installment: ApiAccountPayableInstallment): boolean =>
  installment.status?.toUpperCase() === 'PAID';

export function getInstallmentPendingAmount(
  installment: ApiAccountPayableInstallment
): number {
  if (typeof installment.amountPending === 'number') {
    return Math.max(0, installment.amountPending);
  }
  return Math.max(
    0,
    installment.amount - (installment.amountPaid ?? 0)
  );
}

export function isInstallmentPayable(
  installment: ApiAccountPayableInstallment
): boolean {
  const status = installment.status?.toUpperCase();
  if (status !== 'PENDING' && status !== 'PARTIAL_PAYMENT') return false;
  return getInstallmentPendingAmount(installment) > 0;
}

export function getPayableSelectableInstallments(
  item: ApiAccountPayableItem
): ApiAccountPayableInstallment[] {
  return (item.installments || []).filter(isInstallmentPayable);
}

export function hasPayablePendingInstallments(
  item: ApiAccountPayableItem
): boolean {
  if (item.status?.toUpperCase() === 'PAID') return false;
  return getPayableSelectableInstallments(item).length > 0;
}

export function getPayableNextDueDate(
  item: ApiAccountPayableItem
): string | undefined {
  const pendingDueDates = (item.installments || [])
    .filter((installment) => !isInstallmentPaid(installment))
    .map((installment) => installment.dueDate)
    .filter(Boolean)
    .sort();

  return pendingDueDates[0] || item.dueDate;
}

export function isInstallmentOverdue(
  installment: ApiAccountPayableInstallment,
  today: string = todayAsApiDate()
): boolean {
  if (!installment.dueDate) return false;
  if (isInstallmentPaid(installment)) return false;
  return installment.dueDate.slice(0, 10) < today;
}

export function isPayableOverdue(
  item: ApiAccountPayableItem,
  today: string = todayAsApiDate()
): boolean {
  if (item.status?.toUpperCase() === 'PAID') return false;
  const nextDueDate = getPayableNextDueDate(item);
  if (!nextDueDate) return false;
  return nextDueDate.slice(0, 10) < today;
}

export function getPayableStatusMeta(
  status: string,
  isOverdue: boolean,
  tr: PayableTranslations
): { variant: BadgeVariant; label: string } {
  switch (status?.toUpperCase()) {
    case 'PAID':
      return { variant: 'success', label: tr.statuses.PAID };
    case 'PARTIAL':
    case 'PARTIAL_PAYMENT':
      return { variant: 'purple', label: tr.statuses.PARTIAL };
    case 'PENDING':
    default:
      return isOverdue
        ? { variant: 'danger', label: tr.statuses.OVERDUE }
        : { variant: 'warning', label: tr.statuses.PENDING };
  }
}

export function getPayableDocumentTypeLabel(
  type: string | undefined,
  tr: PayableTranslations
): string {
  if (!type) return tr.noDocument;
  const key = type.toUpperCase() as AccountPayableDocumentType;
  return tr.documentTypes[key] || type;
}

export function getPayableInstallmentProgress(
  installments: ApiAccountPayableInstallment[] = []
): { paidCount: number; totalCount: number } {
  return {
    totalCount: installments.length,
    paidCount: installments.filter(isInstallmentPaid).length,
  };
}

export function matchesPayableSearch(
  item: ApiAccountPayableItem,
  searchQuery: string
): boolean {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return true;

  const supplierName = item.supplier?.name?.toLowerCase() || '';
  const supplierDni = item.supplier?.dni?.toLowerCase() || '';
  const description = item.description?.toLowerCase() || '';
  const documentNumber = item.taxDocument?.number?.toLowerCase() || '';
  const conceptName = item.financialConcept?.name?.toLowerCase() || '';

  return (
    supplierName.includes(q) ||
    supplierDni.includes(q) ||
    description.includes(q) ||
    documentNumber.includes(q) ||
    conceptName.includes(q)
  );
}

export interface PayableKpiSummary {
  matchingCount: number;
  totalCommitted: number;
  totalPaid: number;
  totalPending: number;
  pendingAccountsCount: number;
  paidAccountsCount: number;
  totalInstallmentsCount: number;
  paidInstallmentsCount: number;
  pendingInstallmentsCount: number;
  paymentRatePercent: number;
}

export function computePayableKpis(
  items: ApiAccountPayableItem[],
  churchCurrency: string
): PayableKpiSummary {
  let totalCommitted = 0;
  let totalPaid = 0;
  let totalPending = 0;
  let pendingAccountsCount = 0;
  let paidAccountsCount = 0;
  let totalInstallmentsCount = 0;
  let paidInstallmentsCount = 0;
  let pendingInstallmentsCount = 0;

  for (const item of items) {
    const statusUpper = item.status?.toUpperCase();
    const matchesCurrency =
      !item.symbol || isSameCurrency(item.symbol, churchCurrency);

    if (matchesCurrency) {
      totalCommitted += item.amountTotal ?? 0;
      totalPaid += item.amountPaid ?? 0;
      totalPending += item.amountPending ?? 0;
    }

    if (statusUpper === 'PAID') {
      paidAccountsCount += 1;
    } else {
      pendingAccountsCount += 1;
    }

    for (const installment of item.installments || []) {
      totalInstallmentsCount += 1;
      if (isInstallmentPaid(installment)) {
        paidInstallmentsCount += 1;
      } else {
        pendingInstallmentsCount += 1;
      }
    }
  }

  const paymentRatePercent =
    totalCommitted > 0
      ? Math.min(100, Math.round((totalPaid / totalCommitted) * 100))
      : 0;

  return {
    matchingCount: items.length,
    totalCommitted,
    totalPaid,
    totalPending,
    pendingAccountsCount,
    paidAccountsCount,
    totalInstallmentsCount,
    paidInstallmentsCount,
    pendingInstallmentsCount,
    paymentRatePercent,
  };
}
