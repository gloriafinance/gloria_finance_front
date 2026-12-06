import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleDollarSign,
  FileSpreadsheet,
  Info,
  Mail,
  Printer,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { ReportPeriodFields } from './reports/ReportPeriodFields';
import { useTranslation } from '../i18n/useTranslation';
import { formatCurrency, negativeAmountClass, resolveCurrencySymbol } from '../lib/formatters';
import type { ApiDreSummaryBySymbol } from '../services/dreReportApiService';
import {
  Button,
  EmptyState,
  FilterCard,
  LoadingState,
  PageHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui';

interface DreReportViewProps {
  summaries: ApiDreSummaryBySymbol[];
  year: number;
  month: number;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
  isLoading: boolean;
  isError: boolean;
  error?: unknown;
  onRetry: () => void;
  isSendingPdfEmail: boolean;
  isPdfEmailSent: boolean;
  pdfEmailError?: unknown;
  onSendPdfEmail: () => void;
}

type DreLineEmphasis = 'normal' | 'subtotal' | 'total';

interface DreLine {
  key: string;
  label: string;
  value: number;
  sign?: string;
  emphasis?: DreLineEmphasis;
}

const getErrorStatus = (error: unknown): number | undefined => {
  if (!error || typeof error !== 'object') return undefined;
  const status = (error as { status?: unknown }).status;
  return typeof status === 'number' ? status : undefined;
};

const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1);

const DreSummaryCard: React.FC<{
  summary: ApiDreSummaryBySymbol;
  year: number;
  month: number;
}> = ({ summary, year, month }) => {
  const { t, currentLang } = useTranslation();
  const symbol = resolveCurrencySymbol(summary.symbol);
  const periodLabel = capitalize(
    new Intl.DateTimeFormat(currentLang, {
      month: 'long',
      year: 'numeric',
    }).format(new Date(year, month - 1, 1))
  );

  const formatValue = (value: number) =>
    formatCurrency(value, symbol, currentLang);

  const lines: DreLine[] = [
    {
      key: 'grossRevenue',
      label: t.dre.grossRevenue,
      value: summary.grossRevenue,
    },
    {
      key: 'netRevenue',
      label: t.dre.netRevenue,
      value: summary.netRevenue,
      sign: '=',
      emphasis: 'subtotal',
    },
    {
      key: 'directCosts',
      label: t.dre.directCosts,
      value: summary.directCosts,
      sign: '−',
    },
    {
      key: 'grossProfit',
      label: t.dre.grossProfit,
      value: summary.grossProfit,
      sign: '=',
      emphasis: 'subtotal',
    },
    {
      key: 'operationalExpenses',
      label: t.dre.operationalExpenses,
      value: summary.operationalExpenses,
      sign: '−',
    },
    {
      key: 'ministryTransfers',
      label: t.dre.ministryTransfers,
      value: summary.ministryTransfers,
      sign: '−',
    },
    {
      key: 'operationalResult',
      label: t.dre.operationalResult,
      value: summary.operationalResult,
      sign: '=',
      emphasis: 'subtotal',
    },
    {
      key: 'extraordinaryResults',
      label: t.dre.extraordinaryResults,
      value: summary.extraordinaryResults,
    },
    {
      key: 'capexInvestments',
      label: t.dre.capexInvestments,
      value: summary.capexInvestments,
      sign: '−',
    },
    {
      key: 'netResult',
      label: t.dre.netResult,
      value: summary.netResult,
      sign: '=',
      emphasis: 'total',
    },
  ];

  const netResultTone =
    summary.netResult < 0
      ? 'text-rose-600 dark:text-rose-400'
      : 'text-[#1e6b00] dark:text-[#52e817]';

  return (
    <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden print:break-inside-avoid print:shadow-none">
      <div className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <CircleDollarSign className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
              {symbol}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t.dre.period}: {periodLabel}
            </p>
          </div>
        </div>

        <div className="sm:text-right">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {t.dre.netResult}
          </span>
          <p className={`font-mono text-lg font-black tabular-nums ${netResultTone}`}>
            {formatValue(summary.netResult)}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table aria-label={`${t.dre.title} ${symbol}`}>
          <TableHeader>
            <tr>
              <TableHead>{t.dre.concept}</TableHead>
              <TableHead align="right">
                {t.dre.value} ({symbol})
              </TableHead>
            </tr>
          </TableHeader>
          <TableBody>
            {lines.map((line) => {
              const isSubtotal = line.emphasis === 'subtotal';
              const isTotal = line.emphasis === 'total';

              return (
                <TableRow
                  key={line.key}
                  hoverable={false}
                  className={
                    isTotal
                      ? 'bg-slate-50/80 dark:bg-slate-800/40'
                      : isSubtotal
                        ? 'bg-slate-50/40 dark:bg-slate-800/20'
                        : ''
                  }
                >
                  <TableCell
                    className={
                      isTotal || isSubtotal
                        ? 'font-bold text-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }
                  >
                    <span className="inline-flex items-baseline gap-2">
                      <span className="w-3 shrink-0 text-slate-400 dark:text-slate-500 font-mono">
                        {line.sign || ''}
                      </span>
                      <span>{line.label}</span>
                    </span>
                  </TableCell>
                  <TableCell
                    align="right"
                    nowrap
                    className={`font-mono tabular-nums ${
                      line.value < 0
                        ? `font-bold ${negativeAmountClass(line.value)}`
                        : isTotal
                        ? `text-sm font-black ${netResultTone}`
                        : isSubtotal
                          ? 'font-bold text-slate-900 dark:text-white'
                          : 'font-medium text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {formatValue(line.value)}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </section>
  );
};

export const DreReportView: React.FC<DreReportViewProps> = ({
  summaries,
  year,
  month,
  onYearChange,
  onMonthChange,
  isLoading,
  isError,
  error,
  onRetry,
  isSendingPdfEmail,
  isPdfEmailSent,
  pdfEmailError,
  onSendPdfEmail,
}) => {
  const { t, currentLang } = useTranslation();
  const validYear = Number.isInteger(year) && year >= 1901 && year <= 9999;
  const errorStatus = getErrorStatus(error);
  const pdfEmailErrorStatus = getErrorStatus(pdfEmailError);

  const errorDescription =
    errorStatus === 403
      ? t.dre.errorForbidden
      : errorStatus === 401
        ? t.dre.errorUnauthorized
        : t.dre.errorDescription;

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow={t.dre.eyebrow}
        title={t.dre.title}
        subtitle={t.dre.subtitle}
        icon={<FileSpreadsheet className="w-5 h-5" />}
        className="print:hidden"
        actions={
          <>
            <Button
              variant="outline"
              size="md"
              icon={<Printer className="w-4 h-4" />}
              onClick={() => window.print()}
            >
              {t.dre.print}
            </Button>
            <Button
              variant="primary"
              size="md"
              icon={<Mail className="w-4 h-4" />}
              isLoading={isSendingPdfEmail}
              disabled={isSendingPdfEmail || !validYear}
              onClick={onSendPdfEmail}
            >
              {isSendingPdfEmail ? t.dre.emailingPdf : t.dre.emailPdf}
            </Button>
          </>
        }
      />

      <FilterCard className="print:hidden">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <ReportPeriodFields idPrefix="dre" year={year} month={month} onYearChange={onYearChange} onMonthChange={(value) => { if (value !== null) onMonthChange(value); }} />

          <p className="flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            <Info className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
            <span>{t.dre.multiCurrencyNote}</span>
          </p>
        </div>
      </FilterCard>

      {isPdfEmailSent && !isSendingPdfEmail && (
        <div
          className="flex items-start gap-2 rounded-xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 px-3.5 py-3 text-xs text-emerald-800 dark:text-emerald-300"
          role="status"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{t.dre.pdfEmailSuccess}</span>
        </div>
      )}

      {pdfEmailError !== null && pdfEmailError !== undefined && (
        <div
          className="flex items-start gap-2 rounded-xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-3.5 py-3 text-xs text-rose-700 dark:text-rose-300"
          role="alert"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            {pdfEmailErrorStatus === 403
              ? t.dre.pdfEmailForbidden
              : t.dre.pdfEmailError}
          </span>
        </div>
      )}

      {!validYear ? null : isLoading ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <LoadingState title={t.dre.loading} />
        </div>
      ) : isError ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-200/80 dark:border-rose-900/60 shadow-2xs">
          <EmptyState
            icon={<AlertTriangle className="w-6 h-6 text-rose-500" />}
            title={t.dre.errorTitle}
            description={errorDescription}
            action={
              <Button
                variant="primary"
                size="sm"
                icon={<RefreshCw className="w-3.5 h-3.5" />}
                onClick={onRetry}
              >
                {t.dre.retry}
              </Button>
            }
          />
        </div>
      ) : summaries.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <EmptyState
            icon={<FileSpreadsheet className="w-6 h-6" />}
            title={t.dre.noDataTitle}
            description={t.dre.noDataDescription}
          />
        </div>
      ) : (
        <div className="space-y-4">
          {summaries.map((summary) => (
            <DreSummaryCard
              key={summary.symbol}
              summary={summary}
              year={year}
              month={month}
            />
          ))}

          <p className="flex items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500">
            <ShieldCheck className="w-3 h-3 shrink-0" />
            <span>{t.dre.sourceNote}</span>
          </p>
        </div>
      )}
    </div>
  );
};
