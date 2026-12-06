import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, BarChart3, TrendingUp } from 'lucide-react';
import { CostCenterBreakdown } from './reports/CostCenterBreakdown';
import { ReportIndicator } from './reports/ReportIndicator';
import { ReportPeriodFields } from './reports/ReportPeriodFields';
import { useIncomeStatementQuery } from '../hooks/useIncomeStatementQuery';
import { useAuthStore } from '../store/useAuthStore';
import { useTranslation } from '../i18n/useTranslation';
import { formatCurrency, negativeAmountClass, resolveCurrencySymbol } from '../lib/formatters';
import { Button, DataTable, EmptyState, LoadingState, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, UnderlineTabs } from './ui';

const labels = {
  'pt-BR': { title: 'Demonstrativo de resultados', year: 'Ano', month: 'Mês', all: 'Ano completo', loading: 'Carregando demonstrativo...', error: 'Não foi possível carregar o demonstrativo.', forbidden: 'Você não tem permissão para consultar este relatório.', retry: 'Tentar novamente', empty: 'Nenhum resultado para o período.', income: 'Receitas totais', expense: 'Despesas totais', net: 'Resultado líquido', breakdown: 'Categorias contábeis em', costCenters: 'Totais por centro de custo', costCenter: 'Centro de custo', costCenterTotal: 'Total', costCentersEmpty: 'Nenhum centro de custo neste período.', costCentersUnavailable: 'Dados de centros de custo indisponíveis.', category: 'Categoria', entries: 'Receitas', exits: 'Despesas', result: 'Resultado', invalid: 'Informe um ano válido.', categories: { REVENUE: 'Receitas', COGS: 'Custos diretos', OPEX: 'Despesas operacionais', MINISTRY_TRANSFERS: 'Transferências ministeriais', CAPEX: 'Investimentos', OTHER: 'Outros' } },
  es: { title: 'Estado de resultados', year: 'Año', month: 'Mes', all: 'Año completo', loading: 'Cargando el reporte...', error: 'No se pudo cargar el estado de resultados.', forbidden: 'No tiene permiso para consultar este reporte.', retry: 'Reintentar', empty: 'No hay resultados para el período.', income: 'Ingresos totales', expense: 'Gastos totales', net: 'Resultado neto', breakdown: 'Categorías contables en', costCenters: 'Totales por centro de costo', costCenter: 'Centro de costo', costCenterTotal: 'Total', costCentersEmpty: 'No hay centros de costo en este período.', costCentersUnavailable: 'Datos de centros de costo no disponibles.', category: 'Categoría', entries: 'Ingresos', exits: 'Gastos', result: 'Resultado', invalid: 'Indique un año válido.', categories: { REVENUE: 'Ingresos', COGS: 'Costos directos', OPEX: 'Gastos operativos', MINISTRY_TRANSFERS: 'Transferencias ministeriales', CAPEX: 'Inversiones', OTHER: 'Otros' } },
  en: { title: 'Income statement', year: 'Year', month: 'Month', all: 'Full year', loading: 'Loading report...', error: 'Could not load the income statement.', forbidden: 'You do not have permission to view this report.', retry: 'Try again', empty: 'No results for this period.', income: 'Total income', expense: 'Total expenses', net: 'Net income', breakdown: 'Accounting categories in', costCenters: 'Totals by cost center', costCenter: 'Cost center', costCenterTotal: 'Total', costCentersEmpty: 'No cost centers for this period.', costCentersUnavailable: 'Cost center data is unavailable.', category: 'Category', entries: 'Income', exits: 'Expenses', result: 'Net', invalid: 'Enter a valid year.', categories: { REVENUE: 'Revenue', COGS: 'Direct costs', OPEX: 'Operating expenses', MINISTRY_TRANSFERS: 'Ministry transfers', CAPEX: 'Investments', OTHER: 'Other' } },
} as const;

export const IncomeStatementReport: React.FC<{ churchId: string }> = ({ churchId }) => {
  const { currentLang } = useTranslation();
  const text = labels[currentLang];
  const sessionChurchId = useAuthStore((state) => state.churchSession?.churchId);
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [month, setMonth] = useState<number | null>(() => new Date().getMonth() + 1);
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const defaultCurrency = useAuthStore((state) => state.symbolFormatMoney || state.currencySymbol);
  const validYear = Number.isInteger(year) && year >= 1901 && year <= 9999;
  const report = useIncomeStatementQuery(sessionChurchId || churchId, year, month ?? undefined);
  const summaries = report.data?.summary || [];
  const activeSymbol = summaries.some((item) => item.symbol === selectedSymbol)
    ? selectedSymbol
    : summaries.find((item) => item.symbol === defaultCurrency)?.symbol
      || summaries.find((item) => item.symbol === resolveCurrencySymbol(defaultCurrency))?.symbol
      || summaries[0]?.symbol;
  const categories: Record<string, string> = text.categories;
  const status = (report.error as { status?: number } | null)?.status;
  return <div className="space-y-5">
    <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">{text.title}</h2>
      </div>
      <ReportPeriodFields idPrefix="income-statement" year={year} month={month} onYearChange={setYear} onMonthChange={setMonth} allMonthsLabel={text.all} />
    </div>
    {!validYear ? null : report.isFetching ? <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs"><LoadingState title={text.loading} /></div> : report.isError ? <EmptyState title={text.error} description={status === 403 ? text.forbidden : report.error instanceof Error ? report.error.message : undefined} action={<Button variant="outline" size="md" onClick={() => report.refetch()}>{text.retry}</Button>} /> : report.data && <>{summaries.length === 0 ? <EmptyState icon={<BarChart3 />} title={text.empty} /> : <>
      <UnderlineTabs tabs={summaries.map(({ symbol }) => ({ id: symbol, label: `${text.breakdown} ${symbol}` }))} activeTab={activeSymbol || ''} onChange={setSelectedSymbol} />
      {summaries.filter(({ symbol }) => symbol === activeSymbol).map(({ symbol, summary }) => {
        const money = (amount: number) => formatCurrency(amount, resolveCurrencySymbol(symbol), currentLang);
        return <div key={symbol} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ReportIndicator label={`${text.income} (${symbol})`} amount={summary.totalIncome} formattedValue={money(summary.totalIncome)} variant="emerald" icon={<ArrowUpRight className="w-4 h-4" />} />
          <ReportIndicator label={`${text.expense} (${symbol})`} amount={summary.totalExpenses} formattedValue={money(summary.totalExpenses)} variant="rose" icon={<ArrowDownRight className="w-4 h-4" />} />
          <ReportIndicator label={`${text.net} (${symbol})`} amount={summary.netIncome} formattedValue={money(summary.netIncome)} variant="purple" icon={<TrendingUp className="w-4 h-4" />} />
        </div>;
      })}
    </>}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
        {summaries.filter(({ symbol }) => symbol === activeSymbol).map(({ symbol }) => {
          const money = (amount: number) => formatCurrency(amount, resolveCurrencySymbol(symbol), currentLang);
          const rows = report.data!.breakdown.find((item) => item.symbol === symbol)?.breakdown || [];
          return <DataTable key={symbol} toolbar={<h3 className="text-xs font-bold text-slate-700 dark:text-slate-200">{text.breakdown} {symbol}</h3>}>
            {rows.length === 0 ? <EmptyState title={text.empty} /> : <Table><TableHeader><TableRow><TableHead>{text.category}</TableHead><TableHead align="right">{text.entries}</TableHead><TableHead align="right">{text.exits}</TableHead><TableHead align="right">{text.result}</TableHead></TableRow></TableHeader><TableBody>{rows.map((row) => <TableRow key={row.category}><TableCell>{categories[row.category] || row.category}</TableCell><TableCell align="right" className={`font-mono tabular-nums ${negativeAmountClass(row.income)}`}>{money(row.income)}</TableCell><TableCell align="right" className={`font-mono tabular-nums ${negativeAmountClass(row.expenses)}`}>{money(row.expenses)}</TableCell><TableCell align="right" className={`font-mono tabular-nums ${negativeAmountClass(row.net)}`}>{money(row.net)}</TableCell></TableRow>)}</TableBody></Table>}
          </DataTable>;
        })}
        <CostCenterBreakdown items={report.data.cashFlowSnapshot?.costCenters?.costCenters} />
      </div>
    </>}
  </div>;
};
