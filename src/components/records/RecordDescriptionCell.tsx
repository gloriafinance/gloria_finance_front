import React, { useState } from 'react';
import { Tag, User, Hash, Building2, Bookmark } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { Button } from '../ui';

interface RecordDescriptionCellProps {
  concept?: string;
  description?: string;
  conceptCategory?: string;
  costCenterName?: string;
  referenceType?: string;
  memberName?: string;
  contributorLabel?: string;
  lang?: string;
}

/**
 * RecordDescriptionCell:
 * Elegantly formats financial concept names, descriptions, and metadata badges in the Libro Mayor table.
 */
export const RecordDescriptionCell: React.FC<RecordDescriptionCellProps> = ({
  concept,
  description,
  conceptCategory,
  costCenterName,
  referenceType,
  memberName,
  contributorLabel,
}) => {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);

  // Fallback if only description or only concept is provided
  const mainTitle = concept || description || 'Asiento contable';
  const secondaryText = description && description !== mainTitle ? description : undefined;

  // Parse out installment URN or technical references if present in text
  const parsed = React.useMemo(() => {
    let text = (secondaryText || mainTitle).trim();
    let installmentId: string | null = null;
    let recordRef: string | null = null;

    // Pattern 1: ": parcela: urn:installment:UUID" or "parcela: urn:installment:UUID"
    const installmentMatch = text.match(/[:\s]+parcela:\s*(?:urn:installment:)?([a-f0-9-]{8,})/i);
    if (installmentMatch) {
      installmentId = installmentMatch[1];
      text = text.slice(0, installmentMatch.index).trim();
    }

    // Pattern 2: "urn:financialRecord:UUID"
    const recordRefMatch = text.match(/urn:financialRecord:([a-f0-9-]{8,})/i);
    if (recordRefMatch) {
      recordRef = recordRefMatch[1];
      text = text.replace(recordRefMatch[0], `#${recordRef.slice(0, 8)}`).trim();
    }

    return {
      cleanedText: text,
      installmentId,
      recordRef,
    };
  }, [mainTitle, secondaryText]);

  const effectiveDetail = secondaryText ? parsed.cleanedText : null;
  const isLongDetail = Boolean(effectiveDetail && effectiveDetail.length > 90);
  const displayDetail =
    effectiveDetail && !isExpanded && isLongDetail
      ? `${effectiveDetail.slice(0, 85).trim()}...`
      : effectiveDetail;

  const effectiveContributorLabel = contributorLabel || t.records.table.contributor;

  const localizeTag = (value: string): string => {
    const key = value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');

    switch (key) {
      case 'REVENUE':
        return t.records.table.tagRevenue;
      case 'OPEX':
        return t.records.table.tagOpex;
      case 'CAPEX':
        return t.records.table.tagCapex;
      case 'COGS':
        return t.records.table.tagCogs;
      case 'MINISTRYTRANSFERS':
        return t.records.table.tagMinistryTransfers;
      case 'OTHER':
        return t.records.table.tagOther;
      case 'ACCOUNTSTOPAY':
      case 'ACCOUNTSPAYABLE':
      case 'ACCOUNTPAYABLE':
        return t.records.table.tagAccountsPayable;
      case 'ACCOUNTSTORECEIVE':
      case 'ACCOUNTSRECEIVABLE':
      case 'ACCOUNTRECEIVABLE':
        return t.records.table.tagAccountsReceivable;
      case 'RECURRINGPAYMENT':
        return t.records.table.tagRecurringPayment;
      case 'PURCHASE':
      case 'PURCHASES':
        return t.records.table.tagPurchase;
      case 'SUPPLIER':
        return t.records.table.tagSupplier;
      case 'FINANCIALRECORD':
        return t.records.table.tagFinancialRecord;
      case 'TRANSFER':
        return t.records.table.tagTransfer;
      default:
        return value;
    }
  };

  return (
    <div className="space-y-1 max-w-sm md:max-w-md lg:max-w-lg" title={mainTitle}>
      {/* Primary Concept Title */}
      <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
        {mainTitle}
      </div>

      {/* Secondary Description / Note */}
      {effectiveDetail && (
        <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug break-words">
          <span>{displayDetail}</span>
          {isLongDetail && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              aria-expanded={isExpanded}
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded((prev) => !prev);
              }}
              className="ml-1.5 p-0! text-[#462371]! hover:bg-transparent! hover:underline dark:text-purple-300!"
            >
              {isExpanded ? t.records.table.viewLess : t.records.table.viewMore}
            </Button>
          )}
        </div>
      )}

      {/* Badges Row: Cost Center, Tag/Category, Installment, Reference & Contributor */}
      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
        {/* Cost Center Badge */}
        {costCenterName && (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/80">
            <Building2 className="w-2.5 h-2.5 text-amber-600 dark:text-amber-400" />
            <span className="truncate max-w-[130px]">{costCenterName}</span>
          </span>
        )}

        {/* Concept Category / Tag Badge */}
        {conceptCategory && conceptCategory !== mainTitle && (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-purple-50 dark:bg-purple-950/60 text-[#462371] dark:text-purple-300 border border-purple-200/80 dark:border-purple-800/80">
            <Tag className="w-2.5 h-2.5 text-[#462371] dark:text-purple-400" />
            <span className="truncate max-w-[140px]">{localizeTag(conceptCategory)}</span>
          </span>
        )}

        {/* Reference Type Badge (e.g. Purchase, Sale) */}
        {referenceType && (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-medium bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800/80">
            <Bookmark className="w-2.5 h-2.5 text-blue-500" />
            <span>{localizeTag(referenceType)}</span>
          </span>
        )}

        {/* Parcela Pill Badge */}
        {parsed.installmentId && (
          <span
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-medium bg-purple-50 dark:bg-purple-950/60 text-[#462371] dark:text-purple-300 border border-purple-200/80 dark:border-purple-800/80"
            title={`${t.records.table.installmentBadge}: urn:installment:${parsed.installmentId}`}
          >
            <Hash className="w-2.5 h-2.5" />
            <span>
              {t.records.table.installmentBadge} #{parsed.installmentId.slice(0, 8)}
            </span>
          </span>
        )}

        {/* Member Name */}
        {memberName && (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80">
            <User className="w-2.5 h-2.5 text-emerald-600" />
            <span>
              {effectiveContributorLabel}: {memberName}
            </span>
          </span>
        )}
      </div>
    </div>
  );
};
