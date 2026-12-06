import { BadgeVariant } from '../ui';
import { Translations } from '../../i18n/translations';
import {
  ApiAccountReceivableInstallment,
  ApiAccountReceivableItem,
} from '../../services/accountReceivableApiService';
import { isSameCurrency } from '../../lib/formatters';

type ReceivableTranslations = Translations['commitments']['receivables'];

export function getReceivableStatusMeta(
  status: string,
  tr: ReceivableTranslations
): { variant: BadgeVariant; label: string } {
  switch (status?.toUpperCase()) {
    case 'PAID':
      return { variant: 'success', label: tr.statuses.PAID };
    case 'PENDING_ACCEPTANCE':
      return { variant: 'info', label: tr.statuses.PENDING_ACCEPTANCE };
    case 'DENIED':
      return { variant: 'danger', label: tr.statuses.DENIED };
    case 'PARTIAL_PAYMENT':
      return { variant: 'purple', label: tr.statuses.PARTIAL_PAYMENT };
    case 'PENDING':
    default:
      return { variant: 'warning', label: tr.statuses.PENDING };
  }
}

export function getReceivableTypeLabel(
  type: string,
  tr: ReceivableTranslations
): string {
  const key = type?.toUpperCase() as keyof ReceivableTranslations['types'];
  return tr.types[key] || type;
}

export function getReceivableDebtorTypeLabel(
  debtorType: string,
  tr: ReceivableTranslations
): string {
  const key = debtorType?.toUpperCase() as keyof ReceivableTranslations['debtorTypes'];
  return tr.debtorTypes[key] || debtorType;
}

export function getInstallmentProgress(
  installments: ApiAccountReceivableInstallment[] = []
): { paidCount: number; totalCount: number } {
  const totalCount = installments.length;
  const paidCount = installments.filter((i) => i.status?.toUpperCase() === 'PAID').length;
  return { paidCount, totalCount };
}

export function matchesReceivableSearch(
  item: ApiAccountReceivableItem,
  searchQuery: string
): boolean {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return true;

  const debtorName = item.debtor?.name?.toLowerCase() || '';
  const debtorDni = item.debtor?.debtorDNI?.toLowerCase() || '';
  const description = item.description?.toLowerCase() || '';
  const conceptName = item.financialConcept?.name?.toLowerCase() || '';
  return (
    debtorName.includes(q) ||
    debtorDni.includes(q) ||
    description.includes(q) ||
    conceptName.includes(q)
  );
}

export interface ReceivableKpiSummary {
  matchingCount: number;
  totalCommitted: number;
  totalCollected: number;
  totalPending: number;
  pendingAccountsCount: number;
  paidAccountsCount: number;
  totalInstallmentsCount: number;
  paidInstallmentsCount: number;
  pendingInstallmentsCount: number;
  collectionRatePercent: number;
}

export function computeReceivableKpis(
  items: ApiAccountReceivableItem[],
  churchCurrency: string
): ReceivableKpiSummary {
  let totalCommitted = 0;
  let totalCollected = 0;
  let totalPending = 0;
  let pendingAccountsCount = 0;
  let paidAccountsCount = 0;
  let totalInstallmentsCount = 0;
  let paidInstallmentsCount = 0;
  let pendingInstallmentsCount = 0;

  for (const item of items) {
    const statusUpper = item.status?.toUpperCase();
    const matchesCurrency = !item.symbol || isSameCurrency(item.symbol, churchCurrency);

    if (matchesCurrency) {
      totalCommitted += item.amountTotal ?? 0;
      totalCollected += item.amountPaid ?? 0;
      totalPending += item.amountPending ?? 0;
    }

    if (statusUpper === 'PAID') {
      paidAccountsCount += 1;
    } else if (statusUpper === 'PENDING' || statusUpper === 'PENDING_ACCEPTANCE') {
      pendingAccountsCount += 1;
    }

    const installments = item.installments || [];
    totalInstallmentsCount += installments.length;
    for (const inst of installments) {
      if (inst.status?.toUpperCase() === 'PAID') {
        paidInstallmentsCount += 1;
      } else if (statusUpper !== 'DENIED') {
        pendingInstallmentsCount += 1;
      }
    }
  }

  const collectionRatePercent =
    totalCommitted > 0 ? Math.min(100, Math.round((totalCollected / totalCommitted) * 100)) : 0;

  return {
    matchingCount: items.length,
    totalCommitted,
    totalCollected,
    totalPending,
    pendingAccountsCount,
    paidAccountsCount,
    totalInstallmentsCount,
    paidInstallmentsCount,
    pendingInstallmentsCount,
    collectionRatePercent,
  };
}
