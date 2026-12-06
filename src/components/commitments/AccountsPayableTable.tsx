import React, { useMemo } from 'react';
import {
  AlertTriangle,
  CheckCircle,
  CreditCard,
  Eye,
  FileText,
  Filter,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import {
  AccountPayableStatus,
  ApiAccountPayableItem,
} from '../../services/accountPayableApiService';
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
  getPayableDocumentTypeLabel,
  getPayableInstallmentProgress,
  getPayableNextDueDate,
  getPayableStatusMeta,
  hasPayablePendingInstallments,
  matchesPayableSearch,
  isPayableOverdue,
} from './payableFormatters';

interface AccountsPayableTableProps {
  payables: ApiAccountPayableItem[];
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
  fallbackCurrency: string;
  locale: string;
  statusFilter: AccountPayableStatus | '';
  onStatusFilterChange: (status: AccountPayableStatus | '') => void;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onClearFilters: () => void;
  onViewPayable: (payable: ApiAccountPayableItem) => void;
  onPayPayable: (payable: ApiAccountPayableItem) => void;
  pagination?: React.ReactNode;
}

const PAYABLE_STATUSES: AccountPayableStatus[] = ['PENDING', 'PARTIAL', 'PAID'];

export const AccountsPayableTable: React.FC<AccountsPayableTableProps> = ({
  payables,
  isLoading,
  isFetching,
  isError,
  errorMessage,
  onRetry,
  fallbackCurrency,
  locale,
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchQueryChange,
  onClearFilters,
  onViewPayable,
  onPayPayable,
  pagination,
}) => {
  const { t } = useTranslation();
  const tp = t.commitments.payables;

  const filteredPayables = useMemo(() => {
    if (!searchQuery.trim()) return payables;
    return payables.filter((item) => matchesPayableSearch(item, searchQuery));
  }, [payables, searchQuery]);

  const hasActiveFilters = Boolean(statusFilter || searchQuery.trim());

  return (
    <div className="space-y-4 font-sans">
      {isError && !isLoading ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-200/80 dark:border-rose-900/60 shadow-2xs">
          <EmptyState
            icon={<AlertTriangle className="w-7 h-7 text-rose-500" />}
            title={tp.errorTitle}
            description={errorMessage || tp.errorDescription}
            action={
              <Button
                variant="primary"
                size="sm"
                icon={<RefreshCw className="w-3.5 h-3.5" />}
                onClick={onRetry}
              >
                {tp.retry}
              </Button>
            }
          />
        </div>
      ) : (
        <DataTable
          toolbar={
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 w-full">
              <div className="flex-1">
                <SearchInput
                  value={searchQuery}
                  onChange={onSearchQueryChange}
                  placeholder={tp.searchPlaceholder}
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <Select
                  leftIcon={<Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                  value={statusFilter}
                  onChange={(event) =>
                    onStatusFilterChange(
                      event.target.value as AccountPayableStatus | ''
                    )
                  }
                  fullWidth={false}
                  className="min-w-[190px]"
                >
                  <option value="">{tp.allStatuses}</option>
                  {PAYABLE_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {tp.statuses[status]}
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
                    {tp.clearFilters}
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
            </div>
          }
          pagination={pagination}
        >
          <Table>
            <TableHeader>
              <tr>
                <TableHead>{tp.colSupplier}</TableHead>
                <TableHead>{tp.colDescriptionDocument}</TableHead>
                <TableHead align="center">{tp.colInstallments}</TableHead>
                <TableHead align="center">{tp.colDueDate}</TableHead>
                <TableHead align="right">{tp.colPaid}</TableHead>
                <TableHead align="right">{tp.colPending}</TableHead>
                <TableHead align="right">{tp.colTotal}</TableHead>
                <TableHead align="center">{tp.colStatus}</TableHead>
                <TableHead align="right">{tp.colActions}</TableHead>
              </tr>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableSkeleton rows={6} cols={9} />
              ) : filteredPayables.length === 0 ? (
                <TableEmpty
                  icon={<CreditCard className="w-8 h-8 text-slate-400" />}
                  title={tp.emptyTitle}
                  description={
                    hasActiveFilters ? tp.emptyFilteredDescription : tp.emptyDescription
                  }
                  colSpan={9}
                  action={
                    hasActiveFilters ? (
                      <Button
                        variant="outline"
                        size="sm"
                        icon={<RotateCcw className="w-3.5 h-3.5" />}
                        onClick={onClearFilters}
                      >
                        {tp.clearFilters}
                      </Button>
                    ) : undefined
                  }
                />
              ) : (
                filteredPayables.map((item) => {
                  const currencySymbol = resolveCurrencySymbol(
                    item.symbol || fallbackCurrency
                  );
                  const formatMoney = (value: number) =>
                    formatCurrency(value, currencySymbol, locale);
                  const overdue = isPayableOverdue(item);
                  const statusMeta = getPayableStatusMeta(item.status, overdue, tp);
                  const { paidCount, totalCount } =
                    getPayableInstallmentProgress(item.installments);
                  const nextDueDate = getPayableNextDueDate(item);
                  const documentType = getPayableDocumentTypeLabel(
                    item.taxDocument?.type,
                    tp
                  );

                  return (
                    <TableRow key={item.accountPayableId}>
                      <TableCell>
                        <div className="font-bold text-slate-900 dark:text-white text-xs">
                          {item.supplier?.name || '—'}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                          {item.supplier?.dni && (
                            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                              {item.supplier.dni}
                            </span>
                          )}
                          {item.financialConcept?.name && (
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              {item.financialConcept.name}
                            </span>
                          )}
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {item.description}
                        </div>
                        {item.taxDocument?.number ? (
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-1 flex items-center gap-1">
                            <FileText className="w-3 h-3 text-slate-400 shrink-0" />
                            <span>
                              {documentType}: {item.taxDocument.number}
                            </span>
                          </div>
                        ) : (
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                            {documentType}
                          </div>
                        )}
                      </TableCell>

                      <TableCell align="center" nowrap>
                        <Badge variant="neutral" size="sm" className="font-mono">
                          {paidCount}/{totalCount} {tp.installmentsCount}
                        </Badge>
                      </TableCell>

                      <TableCell align="center" nowrap>
                        <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
                          {nextDueDate ? formatDateDDMMYYYY(nextDueDate) : '—'}
                        </span>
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
                        <div className="inline-flex items-center gap-1.5 justify-end">
                          <Button
                            variant="outline"
                            size="xs"
                            icon={<Eye className="w-3 h-3" />}
                            onClick={() => onViewPayable(item)}
                          >
                            {tp.viewDetails}
                          </Button>

                          {hasPayablePendingInstallments(item) && (
                            <Button
                              variant="success"
                              size="xs"
                              icon={<CheckCircle className="w-3 h-3" />}
                              onClick={() => onPayPayable(item)}
                            >
                              {tp.payButton}
                            </Button>
                          )}
                        </div>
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
