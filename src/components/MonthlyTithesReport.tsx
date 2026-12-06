import React, { useState } from 'react';
import { Coins, HandCoins, Receipt } from 'lucide-react';
import { useMonthlyTithesQuery } from '../hooks/useMonthlyTithesQuery';
import { useAuthStore } from '../store/useAuthStore';
import { useTranslation } from '../i18n/useTranslation';
import { formatCurrency, formatDateDDMMYYYY, negativeAmountClass, resolveCurrencySymbol } from '../lib/formatters';
import { ReportIndicator } from './reports/ReportIndicator';
import { ReportPeriodFields } from './reports/ReportPeriodFields';
import { Button, DataTable, EmptyState, LoadingState, StatGrid, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, UnderlineTabs } from './ui';

const labels = {
  'pt-BR': { title:'Dízimos e dízimo dos dízimos', loading:'Carregando relatório...', error:'Não foi possível carregar os dízimos.', forbidden:'Você não tem permissão para consultar este relatório.', retry:'Tentar novamente', empty:'Nenhum dízimo no período.', total:'Total de dízimos', tenth:'Dízimo dos dízimos (10%)', average:'Média por movimento', totalHint:'Total recebido no período', tenthHint:'Calculado sobre os dízimos recebidos', averageHint:'Total dividido pelo número de movimentos', details:'Movimentos em', date:'Data', description:'Descrição', account:'Conta de disponibilidade', type:'Tipo de conta', amount:'Valor', records:'movimentos', page:'Página', perPage:'Linhas por página', CASH:'Caixa', BANK:'Banco', WALLET:'Carteira', INVESTMENT:'Investimento' },
  es: { title:'Diezmos y diezmo de diezmos', loading:'Cargando reporte...', error:'No se pudieron cargar los diezmos.', forbidden:'No tiene permiso para consultar este reporte.', retry:'Reintentar', empty:'No hay diezmos en el período.', total:'Total de diezmos', tenth:'Diezmo de diezmos (10 %)', average:'Promedio por movimiento', totalHint:'Total recibido en el período', tenthHint:'Calculado sobre los diezmos recibidos', averageHint:'Total dividido entre los movimientos', details:'Movimientos en', date:'Fecha', description:'Descripción', account:'Cuenta de disponibilidad', type:'Tipo de cuenta', amount:'Monto', records:'movimientos', page:'Página', perPage:'Filas por página', CASH:'Caja', BANK:'Banco', WALLET:'Billetera', INVESTMENT:'Inversión' },
  en: { title:'Tithes and tithe of tithes', loading:'Loading report...', error:'Could not load tithes.', forbidden:'You do not have permission to view this report.', retry:'Try again', empty:'No tithes in this period.', total:'Total tithes', tenth:'Tithe of tithes (10%)', average:'Average per transaction', totalHint:'Total received in the period', tenthHint:'Calculated from tithes received', averageHint:'Total divided by number of transactions', details:'Transactions in', date:'Date', description:'Description', account:'Availability account', type:'Account type', amount:'Amount', records:'transactions', page:'Page', perPage:'Rows per page', CASH:'Cash', BANK:'Bank', WALLET:'Wallet', INVESTMENT:'Investment' },
} as const;

export const MonthlyTithesReport: React.FC<{ churchId: string }> = ({ churchId }) => {
  const { currentLang } = useTranslation();
  const text = labels[currentLang];
  const sessionChurchId = useAuthStore((state) => state.churchSession?.churchId);
  const defaultCurrency = useAuthStore((state) => state.symbolFormatMoney || state.currencySymbol);
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [month, setMonth] = useState(() => new Date().getMonth() + 1);
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const validYear = Number.isInteger(year) && year >= 1901 && year <= 9999;
  const report = useMonthlyTithesQuery(sessionChurchId || churchId, year, month);
  const totals = report.data?.totals || [];
  const activeSymbol = totals.some((item) => item.symbol === selectedSymbol) ? selectedSymbol
    : totals.find((item) => item.symbol === defaultCurrency)?.symbol
      || totals.find((item) => item.symbol === resolveCurrencySymbol(defaultCurrency))?.symbol || totals[0]?.symbol;
  const selectedTotal = totals.find((item) => item.symbol === activeSymbol);
  const records = (report.data?.records || []).filter((item) => (item.symbol || 'R$') === activeSymbol);
  const safePage = Math.min(page, Math.max(1, Math.ceil(records.length / perPage)));
  const status = (report.error as { status?: number } | null)?.status;
  const types: Record<string, string> = { CASH: text.CASH, BANK: text.BANK, WALLET: text.WALLET, INVESTMENT: text.INVESTMENT };
  const money = (amount: number) => formatCurrency(amount, resolveCurrencySymbol(activeSymbol), currentLang);

  return <div className="space-y-5">
    <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">{text.title}</h2>
      </div>
      <ReportPeriodFields idPrefix="monthly-tithes" year={year} month={month} onYearChange={(value) => { setYear(value); setPage(1); }} onMonthChange={(value) => { if (value !== null) { setMonth(value); setPage(1); } }} />
    </div>
    {!validYear ? null : report.isFetching ? <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs"><LoadingState title={text.loading} /></div> : report.isError ? <EmptyState title={text.error} description={status === 403 ? text.forbidden : report.error instanceof Error ? report.error.message : undefined} action={<Button variant="outline" size="md" onClick={() => report.refetch()}>{text.retry}</Button>} /> : report.data && (!selectedTotal ? <EmptyState icon={<Coins />} title={text.empty} /> : <>
      <UnderlineTabs tabs={totals.map(({ symbol }) => ({ id: symbol, label: `${text.details} ${symbol}` }))} activeTab={activeSymbol || ''} onChange={(symbol) => { setSelectedSymbol(symbol); setPage(1); }} />
      <StatGrid columns={3}>
        <ReportIndicator label={`${text.total} (${activeSymbol})`} amount={selectedTotal.total} formattedValue={money(selectedTotal.total)} description={`${records.length} ${text.records}`} variant="blue" icon={<Coins className="w-4 h-4" />} />
        <ReportIndicator label={text.tenth} amount={selectedTotal.total * 0.1} formattedValue={money(selectedTotal.total * 0.1)} description={text.tenthHint} variant="purple" icon={<HandCoins className="w-4 h-4" />} />
        <ReportIndicator label={text.average} amount={records.length ? selectedTotal.total / records.length : 0} formattedValue={money(records.length ? selectedTotal.total / records.length : 0)} description={text.averageHint} variant="amber" icon={<Receipt className="w-4 h-4" />} />
      </StatGrid>
      <DataTable toolbar={<h3 className="text-xs font-bold text-slate-700 dark:text-slate-200">{text.details} {activeSymbol}</h3>} pagination={<DataTable.Pagination currentPage={safePage} totalPages={Math.max(1, Math.ceil(records.length / perPage))} totalItems={records.length} itemsPerPage={perPage} onPageChange={setPage} onItemsPerPageChange={(value) => { setPerPage(value); setPage(1); }} itemsLabel={text.records} pageLabel={text.page} perPageLabel={text.perPage} />}>
        {records.length === 0 ? <EmptyState title={text.empty} /> : <Table><TableHeader><TableRow><TableHead>{text.date}</TableHead><TableHead>{text.description}</TableHead><TableHead>{text.account}</TableHead><TableHead>{text.type}</TableHead><TableHead align="right">{text.amount}</TableHead></TableRow></TableHeader><TableBody>{records.slice((safePage - 1) * perPage, safePage * perPage).map((record, index) => <TableRow key={(safePage - 1) * perPage + index}><TableCell>{formatDateDDMMYYYY(record.date)}</TableCell><TableCell>{record.description || '—'}</TableCell><TableCell>{record.availabilityAccountName || '—'}</TableCell><TableCell>{types[record.availabilityAccountType || ''] || record.availabilityAccountType || '—'}</TableCell><TableCell align="right" className={`font-mono tabular-nums ${negativeAmountClass(record.amount)}`}>{money(record.amount)}</TableCell></TableRow>)}</TableBody></Table>}
      </DataTable>
    </>)}
  </div>;
};
