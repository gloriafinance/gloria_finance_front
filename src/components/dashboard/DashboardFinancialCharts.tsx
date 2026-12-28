import React, { useState } from 'react';
import { BarChart3, LineChart, TrendingUp, ArrowUpRight, ArrowDownRight, Scale } from 'lucide-react';
import { MonthlyFinancialSummary } from '../../lib/dashboardMetrics';
import { formatCurrency } from '../../lib/formatters';
import { Button } from '../ui';

interface DashboardFinancialChartsProps {
  data: MonthlyFinancialSummary[];
  averageIncome: number;
  averageExpense: number;
  averageNet: number;
  currency: string;
  locale: string;
}

export const DashboardFinancialCharts: React.FC<DashboardFinancialChartsProps> = ({
  data,
  averageIncome,
  averageExpense,
  averageNet,
  currency,
  locale,
}) => {
  const [chartMode, setChartMode] = useState<'bars' | 'net'>('bars');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const formatMoney = (val: number) => formatCurrency(val, currency, locale);

  // Maximum value for scale
  const maxBarValue = Math.max(
    ...data.flatMap((d) => [d.income, d.expense]),
    1000
  );

  const maxNetValue = Math.max(
    ...data.map((d) => Math.abs(d.netResult)),
    1000
  );

  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4 font-sans">
      {/* Header with Title and Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/80 pb-3">
        <div className="min-w-0 max-w-full space-y-0.5">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#462371] dark:text-purple-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Evolução Financeira dos Últimos 6 Meses
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Comparativo de receitas operacionais, custos e resultado líquido contábil
          </p>
        </div>

        <div className="flex min-w-0 max-w-full items-center gap-2">
          {/* Mode toggle */}
          <div className="inline-flex max-w-full flex-wrap p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-xs font-semibold">
            <Button
              type="button"
              variant={chartMode === 'bars' ? 'outline' : 'ghost'}
              size="xs"
              icon={<BarChart3 className="w-3.5 h-3.5" />}
              onClick={() => setChartMode('bars')}
              aria-pressed={chartMode === 'bars'}
            >
              <span>Receitas vs Despesas</span>
            </Button>
            <Button
              type="button"
              variant={chartMode === 'net' ? 'outline' : 'ghost'}
              size="xs"
              icon={<LineChart className="w-3.5 h-3.5" />}
              onClick={() => setChartMode('net')}
              aria-pressed={chartMode === 'net'}
            >
              <span>Resultado Líquido</span>
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Benchmark Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Média Mensal de Entradas
            </span>
            <div className="font-mono font-bold text-sm text-emerald-700 dark:text-emerald-300">
              +{formatMoney(averageIncome)}
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Média Mensal de Saídas
            </span>
            <div className="font-mono font-bold text-sm text-rose-600 dark:text-rose-400">
              -{formatMoney(averageExpense)}
            </div>
          </div>
          <ArrowDownRight className="w-4 h-4 text-rose-600 dark:text-rose-400" />
        </div>

        <div className="p-3 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200/50 dark:border-purple-900/30 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#462371] dark:text-purple-300">
              Superávit Médio / Mês
            </span>
            <div
              className={`font-mono font-bold text-sm ${
                averageNet >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {averageNet >= 0 ? '+' : ''}
              {formatMoney(averageNet)}
            </div>
          </div>
          <Scale className="w-4 h-4 text-[#462371] dark:text-purple-400" />
        </div>
      </div>

      {/* Interactive Chart Canvas */}
      <div className="pt-2">
        {chartMode === 'bars' ? (
          /* Mode 1: Side-by-side grouped bars */
          <div className="space-y-3">
            <div className="relative h-56 flex items-end justify-between gap-1 sm:gap-2 xl:gap-6 pt-6 px-2 border-b border-slate-200/80 dark:border-slate-800">
              {data.map((item, idx) => {
                const incomeHeight = Math.max(12, Math.round((item.income / maxBarValue) * 160));
                const expenseHeight = Math.max(12, Math.round((item.expense / maxBarValue) * 160));
                const isHovered = hoveredIdx === idx;

                return (
                  <div
                    key={item.monthKey}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="flex-1 min-w-0 flex flex-col items-center justify-end h-full cursor-pointer group"
                  >
                    {/* Hover Tooltip */}
                    {isHovered && (
                      <div className="absolute left-1/2 top-0 z-30 w-max max-w-full -translate-x-1/2 bg-slate-900 text-white text-[10px] font-mono py-1 px-2.5 rounded-lg shadow-lg pointer-events-none animate-fade-in flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                        <span className="text-emerald-400 font-bold">+{formatMoney(item.income)}</span>
                        <span>·</span>
                        <span className="text-rose-400 font-bold">-{formatMoney(item.expense)}</span>
                      </div>
                    )}

                    {/* Bars pair */}
                    <div className="w-full flex items-end justify-center gap-1 sm:gap-2">
                      {/* Income Bar */}
                      <div
                        style={{ height: `${incomeHeight}px` }}
                        className={`w-full min-w-0 max-w-3.5 sm:max-w-6 rounded-t-md transition-all duration-300 ${
                          isHovered
                            ? 'bg-[#3bd501] shadow-md shadow-[#3bd501]/30'
                            : 'bg-[#3bd501]/90 dark:bg-[#3bd501]/80'
                        }`}
                        title={`Receitas: ${formatMoney(item.income)}`}
                      />
                      {/* Expense Bar */}
                      <div
                        style={{ height: `${expenseHeight}px` }}
                        className={`w-full min-w-0 max-w-3.5 sm:max-w-6 rounded-t-md transition-all duration-300 ${
                          isHovered
                            ? 'bg-rose-500 shadow-md shadow-rose-500/20'
                            : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                        title={`Despesas: ${formatMoney(item.expense)}`}
                      />
                    </div>

                    {/* Month Label */}
                    <span
                      className={`text-[10px] sm:text-xs whitespace-nowrap mt-2 transition-colors font-medium ${
                        isHovered
                          ? 'font-bold text-[#462371] dark:text-purple-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.shortLabel}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#3bd501]" />
                <span className="font-medium">Receitas Operacionais</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-slate-300 dark:bg-slate-700" />
                <span className="font-medium">Despesas e Pagamentos</span>
              </div>
            </div>
          </div>
        ) : (
          /* Mode 2: Net Surplus / Deficit Area & Flow */
          <div className="space-y-3">
            <div className="h-56 flex items-center justify-between gap-1 sm:gap-2 xl:gap-6 px-2 relative border-b border-slate-200/80 dark:border-slate-800">
              {/* Zero baseline */}
              <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-slate-300 dark:border-slate-700 pointer-events-none" />

              {data.map((item, idx) => {
                const isPositive = item.netResult >= 0;
                const barHeight = Math.max(10, Math.round((Math.abs(item.netResult) / maxNetValue) * 75));
                const isHovered = hoveredIdx === idx;

                return (
                  <div
                    key={item.monthKey}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="flex-1 min-w-0 flex flex-col items-center justify-center h-full cursor-pointer group"
                  >
                    {/* Hover Tooltip */}
                    {isHovered && (
                      <div className="absolute left-1/2 top-2 z-30 w-max max-w-full -translate-x-1/2 bg-slate-900 text-white text-[10px] font-mono py-1 px-2.5 rounded-lg shadow-lg pointer-events-none animate-fade-in flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1">
                        <span>{item.fullLabel}:</span>
                        <strong className={isPositive ? 'text-emerald-400' : 'text-rose-400'}>
                          {isPositive ? '+' : ''}
                          {formatMoney(item.netResult)}
                        </strong>
                      </div>
                    )}

                    {/* Column from Zero line */}
                    <div className="relative h-full w-full flex flex-col justify-center items-center">
                      {isPositive ? (
                        <div className="flex flex-col items-center justify-end h-1/2 w-full pb-0.5">
                          <div
                            style={{ height: `${barHeight}px` }}
                            className={`w-full max-w-6 sm:max-w-10 rounded-t-md transition-all ${
                              isHovered
                                ? 'bg-[#3bd501] shadow-md shadow-[#3bd501]/30'
                                : 'bg-[#3bd501]/90 dark:bg-[#3bd501]/80'
                            }`}
                          />
                        </div>
                      ) : (
                        <div className="h-1/2 w-full" />
                      )}

                      {!isPositive ? (
                        <div className="flex flex-col items-center justify-start h-1/2 w-full pt-0.5">
                          <div
                            style={{ height: `${barHeight}px` }}
                            className={`w-full max-w-6 sm:max-w-10 rounded-b-md transition-all ${
                              isHovered
                                ? 'bg-rose-500 shadow-md shadow-rose-500/20'
                                : 'bg-rose-600/90 dark:bg-rose-500/80'
                            }`}
                          />
                        </div>
                      ) : (
                        <div className="h-1/2 w-full" />
                      )}
                      {/* Month Label */}
                      <span
                        className={`text-[10px] sm:text-xs whitespace-nowrap mt-2 transition-colors font-medium absolute bottom-1 ${
                          isHovered
                            ? 'font-bold text-[#462371] dark:text-purple-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.shortLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#3bd501]" />
                <span className="font-medium">Superávit (Resultado Positivo)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-rose-600 dark:bg-rose-500" />
                <span className="font-medium">Déficit (Resultado Negativo)</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
