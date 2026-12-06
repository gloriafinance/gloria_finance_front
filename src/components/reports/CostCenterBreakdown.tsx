import React, { useState } from 'react';
import { Building2, Layers3 } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useAuthStore } from '../../store/useAuthStore';
import { formatCurrency, negativeAmountClass, resolveCurrencySymbol } from '../../lib/formatters';
import { IncomeStatementCostCenter } from '../../services/incomeStatementApiService';
import { Badge, DataTable, EmptyState, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, UnderlineTabs } from '../ui';

const labels = {
  'pt-BR': { title: 'Centros de custo', subtitle: 'Totais registrados no período selecionado', tab: 'Centros de custo em', center: 'Centro de custo', total: 'Total', empty: 'Nenhum centro de custo neste período.', unavailable: 'Dados de centros de custo indisponíveis.' },
  es: { title: 'Centros de costo', subtitle: 'Totales registrados en el período seleccionado', tab: 'Centros de costo en', center: 'Centro de costo', total: 'Total', empty: 'No hay centros de costo en este período.', unavailable: 'Datos de centros de costo no disponibles.' },
  en: { title: 'Cost centers', subtitle: 'Totals recorded in the selected period', tab: 'Cost centers in', center: 'Cost center', total: 'Total', empty: 'No cost centers for this period.', unavailable: 'Cost center data is unavailable.' },
} as const;

export const CostCenterBreakdown: React.FC<{ items?: IncomeStatementCostCenter[] }> = ({ items }) => {
  const { currentLang } = useTranslation();
  const text = labels[currentLang];
  const defaultCurrency = useAuthStore((state) => state.symbolFormatMoney || state.currencySymbol);
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const symbols = Array.from(new Set((items || []).map((item) => item.symbol).filter(Boolean)));
  const activeSymbol = symbols.includes(selectedSymbol || '') ? selectedSymbol : symbols.find((symbol) => symbol === defaultCurrency) || symbols.find((symbol) => symbol === resolveCurrencySymbol(defaultCurrency)) || symbols[0];
  const totals = new Map<string, { name: string; total: number }>();
  for (const item of items || []) {
    if (item.symbol !== activeSymbol || !item.costCenter?.costCenterId || typeof item.total !== 'number') continue;
    const id = item.costCenter.costCenterId;
    const previous = totals.get(id);
    totals.set(id, { name: item.costCenter.costCenterName || id, total: (previous?.total || 0) + item.total });
  }

  return <section>
    <DataTable toolbar={
      <div className="w-full flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-[#462371] dark:text-purple-300 flex items-center justify-center">
              <Layers3 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{text.title}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{text.subtitle}</p>
            </div>
          </div>
          {symbols.length === 1 && <Badge variant="purple" size="md">{activeSymbol}</Badge>}
        </div>
        {symbols.length > 1 && <UnderlineTabs tabs={symbols.map((symbol) => ({ id: symbol, label: `${text.tab} ${symbol}` }))} activeTab={activeSymbol || ''} onChange={setSelectedSymbol} />}
      </div>
    }>
      {!items ? <EmptyState title={text.unavailable} /> : totals.size === 0 ? <EmptyState title={text.empty} /> : <Table>
        <TableHeader><TableRow><TableHead>{text.center}</TableHead><TableHead align="right">{text.total} ({activeSymbol})</TableHead></TableRow></TableHeader>
        <TableBody>{Array.from(totals, ([id, center]) => <TableRow key={id}>
          <TableCell>
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center"><Building2 className="w-4 h-4" aria-hidden="true" /></div>
              <p className="font-semibold text-slate-800 dark:text-slate-100">{center.name}</p>
            </div>
          </TableCell>
          <TableCell align="right" nowrap className={`font-mono font-bold tabular-nums ${negativeAmountClass(center.total) || 'text-slate-900 dark:text-white'}`}>{formatCurrency(center.total, resolveCurrencySymbol(activeSymbol), currentLang)}</TableCell>
        </TableRow>)}</TableBody>
      </Table>}
    </DataTable>
  </section>;
};
