import React, { useState } from 'react';
import { Calendar, CheckCircle2, Lock, RefreshCw, Unlock } from 'lucide-react';
import type { FinancialMonthApiRecord } from '../../services/financialMonthsApiService';
import { formatDateDDMMYYYY } from '../../lib/formatters';
import { useTranslation } from '../../i18n/useTranslation';
import {
  Badge,
  Button,
  DataTable,
  EmptyState,
  FormField,
  LoadingState,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui';

interface FinancialMonthsTabProps {
  financialMonths: FinancialMonthApiRecord[];
  year: number;
  availableYears: number[];
  onYearChange: (year: number) => void;
  isLoading: boolean;
  error: unknown;
  onRetry: () => void;
  isTogglingMonth: string | null;
  onToggleMonthStatus: (month: FinancialMonthApiRecord) => Promise<void>;
}

export const FinancialMonthsTab: React.FC<FinancialMonthsTabProps> = ({
  financialMonths,
  year,
  availableYears,
  onYearChange,
  isLoading,
  error,
  onRetry,
  isTogglingMonth,
  onToggleMonthStatus,
}) => {
  const { t, currentLang } = useTranslation();
  const text = t.financialConfiguration;
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const getMonthName = (month: FinancialMonthApiRecord) =>
    new Intl.DateTimeFormat(currentLang, {
      month: 'long',
      year: 'numeric',
    }).format(new Date(month.year, month.month - 1, 1));

  const handleToggleMonthStatus = async (month: FinancialMonthApiRecord) => {
    setActionError(null);
    setActionSuccess(null);

    try {
      await onToggleMonthStatus(month);
      setActionSuccess(
        month.closed ? text.monthReopenedSuccess : text.monthClosedSuccess,
      );
    } catch (toggleError) {
      setActionError(
        toggleError instanceof Error ? toggleError.message : text.monthUpdateError,
      );
    }
  };

  const toolbar = (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 w-full">
      <div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          {text.monthsTitle}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {text.monthsSubtitle}
        </p>
      </div>
      <div className="w-full sm:w-44">
        <FormField label={text.fiscalYear} htmlFor="financial-month-year">
          <Select
            id="financial-month-year"
            aria-label={text.fiscalYear}
            sizeVariant="sm"
            value={String(year)}
            options={availableYears.map((availableYear) => ({
              value: String(availableYear),
              label: String(availableYear),
            }))}
            onChange={(event) => onYearChange(Number(event.target.value))}
          />
        </FormField>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {actionSuccess && (
        <div
          className="flex items-center gap-2 rounded-xl border border-[#3bd501]/30 bg-[#3bd501]/10 px-4 py-3 text-xs font-semibold text-[#1e6b00] dark:text-[#52e817]"
          role="status"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {actionSuccess}
        </div>
      )}
      {actionError && (
        <div
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
          role="alert"
        >
          {actionError}
        </div>
      )}

      <DataTable toolbar={toolbar}>
        {isLoading ? (
          <LoadingState compact title={text.monthsLoading} />
        ) : error ? (
          <EmptyState
            icon={<RefreshCw className="w-5 h-5" />}
            title={text.monthsErrorTitle}
            description={error instanceof Error ? error.message : text.monthsErrorDescription}
            action={
              <Button variant="outline" size="sm" onClick={onRetry}>
                {text.retry}
              </Button>
            }
          />
        ) : financialMonths.length === 0 ? (
          <EmptyState
            icon={<Calendar className="w-5 h-5" />}
            title={text.monthsEmptyTitle}
            description={text.monthsEmptyDescription}
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{text.financialMonth}</TableHead>
                <TableHead align="center">{text.monthStatus}</TableHead>
                <TableHead align="center">{text.monthAudit}</TableHead>
                <TableHead align="center">{text.monthAction}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {financialMonths.map((month) => {
                const monthKey = `${month.year}-${month.month}`;
                const isToggling = isTogglingMonth === monthKey;

                return (
                  <TableRow key={month.financialMonthId}>
                    <TableCell className="font-bold text-slate-900 dark:text-white capitalize">
                      {getMonthName(month)}
                    </TableCell>
                    <TableCell align="center">
                      <Badge
                        variant={month.closed ? 'neutral' : 'success'}
                        size="sm"
                        icon={
                          month.closed ? (
                            <Lock className="w-3 h-3" />
                          ) : (
                            <Unlock className="w-3 h-3" />
                          )
                        }
                      >
                        {month.closed ? text.monthClosed : text.monthOpen}
                      </Badge>
                    </TableCell>
                    <TableCell align="center" className="text-[11px] text-slate-500 dark:text-slate-400">
                      {month.closedBy || '—'}
                      {month.closedAt && (
                        <div className="font-mono tabular-nums">
                          {formatDateDDMMYYYY(month.closedAt)}
                        </div>
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <Button
                        type="button"
                        variant={month.closed ? 'outline' : 'success'}
                        size="xs"
                        isLoading={isToggling}
                        onClick={() => void handleToggleMonthStatus(month)}
                      >
                        {month.closed ? text.reopenMonth : text.closeMonth}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </DataTable>
    </div>
  );
};
