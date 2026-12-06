import React, { useMemo } from 'react';
import {
  AlertTriangle,
  Eye,
  Filter,
  HandCoins,
  RefreshCw,
  RotateCcw,
  Tag,
} from 'lucide-react';
import {
  AccountReceivableStatus,
  AccountReceivableType,
  ApiAccountReceivableItem,
} from '../../services/accountReceivableApiService';
import {
  formatCurrency,
  formatDateDDMMYYYY,
  resolveCurrencySymbol,
} from '../../lib/formatters';
import { useTranslation } from '../../i18n/useTranslation';
import {
  Badge,
  Button,
  DataTable,
  EmptyState,
  FilterCard,
  SearchInput,
  Select,
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeader,
  TableRow,
  TableSkeleton,
} from '../ui';
import {
  getInstallmentProgress,
  getReceivableDebtorTypeLabel,
  getReceivableStatusMeta,
  getReceivableTypeLabel,
  matchesReceivableSearch,
} from './receivableFormatters';

interface CommitmentsReceivablesListProps {
  receivables: ApiAccountReceivableItem[];
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
  fallbackCurrency: string;
  locale: string;
  statusFilter: AccountReceivableStatus | '';
  onStatusFilterChange: (status: AccountReceivableStatus | '') => void;
  typeFilter: AccountReceivableType | '';
  onTypeFilterChange: (type: AccountReceivableType | '') => void;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onClearFilters: () => void;
  onViewReceivable: (item: ApiAccountReceivableItem) => void;
  pagination?: React.ReactNode;
}

const RECEIVABLE_STATUSES: AccountReceivableStatus[] = [
  'PENDING',
  'PAID',
  'PENDING_ACCEPTANCE',
  'DENIED',
];

const RECEIVABLE_TYPES: AccountReceivableType[] = [
  'CONTRIBUTION',
  'LOAN',
  'SERVICE',
  'INTERINSTITUTIONAL',
  'RENTAL',
  'FINANCIAL',
  'LEGAL',
];

export const CommitmentsReceivablesList: React.FC<CommitmentsReceivablesListProps> = ({
  receivables,
  isLoading,
  isFetching,
  isError,
  errorMessage,
  onRetry,
  fallbackCurrency,
  locale,
  statusFilter,
  onStatusFilterChange,
  typeFilter,
  onTypeFilterChange,
  searchQuery,
  onSearchQueryChange,
  onClearFilters,
  onViewReceivable,
  pagination,
}) => {
  const { t } = useTranslation();
  const tr = t.commitments.receivables;

  const filteredReceivables = useMemo(() => {
    if (!searchQuery.trim()) return receivables;
    return receivables.filter((item) => matchesReceivableSearch(item, searchQuery));
  }, [receivables, searchQuery]);

  const hasActiveFilters = Boolean(statusFilter || typeFilter || searchQuery.trim());

  return (
    <div className="space-y-4 font-sans">
      {/* Search and API Filters Bar */}
      <FilterCard className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 text-xs">
        <div className="flex-1">
          <SearchInput
            value={searchQuery}
            onChange={onSearchQueryChange}
            placeholder={tr.searchPlaceholder}
          />
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <Select
            leftIcon={<Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
            value={statusFilter}
            onChange={(e) =>
              onStatusFilterChange(e.target.value as AccountReceivableStatus | '')
            }
            fullWidth={false}
            className="min-w-[190px]"
          >
            <option value="">{tr.allStatuses}</option>
            {RECEIVABLE_STATUSES.map((status) => (
              <option key={status} value={status}>
                {tr.statuses[status]}
              </option>
            ))}
          </Select>

          <Select
            leftIcon={<Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
            value={typeFilter}
            onChange={(e) =>
              onTypeFilterChange(e.target.value as AccountReceivableType | '')
            }
            fullWidth={false}
            className="min-w-[190px]"
          >
            <option value="">{tr.allTypes}</option>
            {RECEIVABLE_TYPES.map((type) => (
              <option key={type} value={type}>
                {tr.types[type]}
              </option>
            ))}
          </Select>

          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              icon={<RotateCcw className="w-3.5 h-3.5" />}
              onClick={onClearFilters}
            >
              {tr.clearFilters}
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            icon={<RefreshCw className="w-3.5 h-3.5" />}
            isLoading={isFetching && !isLoading}
            onClick={onRetry}
          >
            {t.common.refresh}
          </Button>
        </div>
      </FilterCard>

      {/* Error State */}
      {isError && !isLoading ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-200/80 dark:border-rose-900/60 shadow-2xs">
          <EmptyState
            icon={<AlertTriangle className="w-7 h-7 text-rose-500" />}
            title={tr.errorTitle}
            description={errorMessage || tr.errorDescription}
            action={
              <Button
                variant="primary"
                size="sm"
                icon={<RefreshCw className="w-3.5 h-3.5" />}
                onClick={onRetry}
              >
                {tr.retry}
              </Button>
            }
          />
        </div>
      ) : (
        <DataTable pagination={pagination}>
          <Table>
            <TableHeader>
              <tr>
                <TableHead>{tr.colDebtor}</TableHead>
                <TableHead>{tr.colDescriptionConcept}</TableHead>
                <TableHead align="center">{tr.colInstallments}</TableHead>
                <TableHead align="right">{tr.colPaid}</TableHead>
                <TableHead align="right">{tr.colPending}</TableHead>
                <TableHead align="right">{tr.colTotal}</TableHead>
                <TableHead align="center">{tr.colStatus}</TableHead>
                <TableHead align="right">{tr.colActions}</TableHead>
              </tr>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableSkeleton rows={6} cols={8} />
              ) : filteredReceivables.length === 0 ? (
                <TableEmpty
                  icon={<HandCoins className="w-8 h-8 text-slate-400" />}
                  title={tr.emptyTitle}
                  description={
                    hasActiveFilters ? tr.emptyFilteredDescription : tr.emptyDescription
                  }
                  colSpan={8}
                  action={
                    hasActiveFilters ? (
                      <Button
                        variant="outline"
                        size="sm"
                        icon={<RotateCcw className="w-3.5 h-3.5" />}
                        onClick={onClearFilters}
                      >
                        {tr.clearFilters}
                      </Button>
                    ) : undefined
                  }
                />
              ) : (
                filteredReceivables.map((item) => {
                  const currencySymbol = resolveCurrencySymbol(
                    item.symbol || fallbackCurrency
                  );
                  const formatMoney = (val: number) =>
                    formatCurrency(val, currencySymbol, locale);
                  const statusMeta = getReceivableStatusMeta(item.status, tr);
                  const typeLabel = getReceivableTypeLabel(item.type, tr);
                  const debtorTypeLabel = getReceivableDebtorTypeLabel(
                    item.debtor?.debtorType || '',
                    tr
                  );
                  const { paidCount, totalCount } = getInstallmentProgress(
                    item.installments
                  );

                  return (
                    <TableRow key={item.accountReceivableId}>
                      <TableCell>
                        <div className="font-bold text-slate-900 dark:text-white text-xs">
                          {item.debtor?.name || '—'}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                          {debtorTypeLabel && (
                            <Badge variant="outline" size="xs">
                              {debtorTypeLabel}
                            </Badge>
                          )}
                          {item.debtor?.debtorDNI && item.debtor.debtorDNI !== 'N/A' && (
                            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                              {item.debtor.debtorDNI}
                            </span>
                          )}
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {item.description}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                          <Badge variant="purple" size="xs">
                            {typeLabel}
                          </Badge>
                          {item.financialConcept?.name && (
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              {item.financialConcept.name}
                            </span>
                          )}
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                            · {tr.createdLabel} {formatDateDDMMYYYY(item.createdAt)}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell align="center" nowrap>
                        <Badge variant="neutral" size="sm" className="font-mono">
                          {paidCount}/{totalCount} {tr.installmentsCount}
                        </Badge>
                      </TableCell>

                      <TableCell
                        align="right"
                        nowrap
                        className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400"
                      >
                        {formatMoney(item.amountPaid ?? 0)}
                      </TableCell>

                      <TableCell
                        align="right"
                        nowrap
                        className="font-mono font-bold tabular-nums text-amber-700 dark:text-amber-400"
                      >
                        {formatMoney(item.amountPending ?? 0)}
                      </TableCell>

                      <TableCell
                        align="right"
                        nowrap
                        className="font-mono font-black tabular-nums text-slate-900 dark:text-white"
                      >
                        {formatMoney(item.amountTotal ?? 0)}
                      </TableCell>

                      <TableCell align="center" nowrap>
                        <Badge variant={statusMeta.variant} size="sm">
                          {statusMeta.label}
                        </Badge>
                      </TableCell>

                      <TableCell align="right" nowrap>
                        <Button
                          variant="outline"
                          size="xs"
                          icon={<Eye className="w-3 h-3" />}
                          onClick={() => onViewReceivable(item)}
                        >
                          {tr.viewDetails}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </DataTable>
      )}
    </div>
  );
};
