import React, { useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Calendar, ChevronDown, Eye, FileSpreadsheet, FileText, Loader2, TrendingUp, Wallet } from 'lucide-react';
import { useCashFlowDetailsQuery, useCashFlowExportMutation, useCashFlowReportQuery } from '../hooks/useCashFlowQueries';
import { useMountEffect } from '../hooks/use-mount-effect';
import { useDashboardAvailabilityAccountsQuery } from '../hooks/useDashboardApiQueries';
import { useCostCentersQuery } from '../hooks/useFinancialRecordsApiQueries';
import { formatCurrency, formatDateDDMMYYYY, isSameCurrency, negativeAmountClass, resolveCurrencySymbol } from '../lib/formatters';
import { useTranslation } from '../i18n/useTranslation';
import { CashFlowExportFormat, CashFlowFilters, CashFlowGroupBy } from '../services/cashFlowApiService';
import { BankAccount, ChurchTenant, CostCenter, FinancialConcept, FinancialRecord } from '../types/gloria';
import { Badge, Button, Checkbox, DataTable, EmptyState, FormField, Input, LoadingState, Modal, Select, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui';
import { ReportIndicator } from './reports/ReportIndicator';
import { VoucherModal } from './VoucherModal';
import { downloadBlob } from '../services/financialRecordsApiService';
import { cashFlowText } from './cashFlowText';

interface CashFlowReportProps {
  records: FinancialRecord[]; accounts: BankAccount[]; church: ChurchTenant; costCenters: CostCenter[]; concepts: FinancialConcept[];
}
function dateString(date: Date) {
  const y = date.getFullYear(); const m = String(date.getMonth() + 1).padStart(2, '0'); const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
export function bucketRange(period: string, group: CashFlowGroupBy, startDate: string, endDate: string) {
  const date = new Date(period);
  const begin = date.toISOString().slice(0, 10);
  if (group === 'day') date.setUTCDate(date.getUTCDate() + 1);
  else if (group === 'week') date.setUTCDate(date.getUTCDate() + 7);
  else date.setUTCMonth(date.getUTCMonth() + 1);
  date.setUTCDate(date.getUTCDate() - 1);
  const end = date.toISOString().slice(0, 10);
  return { startDate: begin < startDate ? startDate : begin, endDate: end > endDate ? endDate : end };
}

export const CashFlowReport: React.FC<CashFlowReportProps> = ({ church, accounts }) => {
  const { t, currentLang } = useTranslation();
  const text = cashFlowText[currentLang];
  const now = new Date();
  const [startDate, setStartDate] = useState(() => dateString(new Date(now.getFullYear(), now.getMonth(), 1)));
  const [endDate, setEndDate] = useState(() => dateString(now));
  const [groupBy, setGroupBy] = useState<CashFlowGroupBy>('day');
  const [symbol, setSymbol] = useState(() => resolveCurrencySymbol(church.symbolFormatMoney || church.currency || 'R$'));
  const [method, setMethod] = useState('');
  const [accountIds, setAccountIds] = useState<string[]>([]);
  const [costCenterId, setCostCenterId] = useState('');
  const [includeProjection, setIncludeProjection] = useState(false);
  const [projectionBuckets, setProjectionBuckets] = useState(3);
  const [selectedPeriod, setSelectedPeriod] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [voucher, setVoucher] = useState<FinancialRecord | null>(null);
  const { data: availableAccounts = [], isLoading: accountsLoading } = useDashboardAvailabilityAccountsQuery();
  const { data: costCenters = [] } = useCostCentersQuery();
  const currencies = Array.from(new Set([symbol, ...availableAccounts.map((account) => account.symbol).filter(Boolean)]));
  const visibleAccounts = availableAccounts.filter((account) => account.active && isSameCurrency(account.symbol, symbol) && (!method || account.accountType === method));
  const filters: CashFlowFilters = { startDate, endDate, groupBy, symbol, method: method || undefined, availabilityAccountId: accountIds, costCenterId: costCenterId || undefined, includeProjection, projectionBuckets };
  const valid = Boolean(startDate && endDate && startDate <= endDate && (!includeProjection || (Number.isInteger(projectionBuckets) && projectionBuckets > 0)));
  const report = useCashFlowReportQuery(filters, valid);
  const exportMutation = useCashFlowExportMutation();
  const exportingRef = useRef(false);
  const [exportFormat, setExportFormat] = useState<CashFlowExportFormat | null>(null);
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const [exportError, setExportError] = useState('');
  useMountEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
        setIsExportMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsExportMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  });
  const handleExport = async (format: CashFlowExportFormat) => {
    if (!valid || exportingRef.current) return;
    exportingRef.current = true;
    setExportFormat(format);
    setExportError('');
    try {
      const result = await exportMutation.mutateAsync({ filters, format });
      downloadBlob(result.blob, result.fileName);
    } catch (error) {
      const detail = error instanceof Error && !(error instanceof TypeError) ? error.message : '';
      setExportError(detail ? `${text.exportError} ${detail}` : text.exportError);
    } finally {
      exportingRef.current = false;
      setExportFormat(null);
    }
  };
  const handleSelectExportFormat = (format: CashFlowExportFormat) => {
    setIsExportMenuOpen(false);
    void handleExport(format);
  };
  const detailFilters = selectedPeriod ? { ...filters, ...bucketRange(selectedPeriod, groupBy, startDate, endDate), includeProjection: false } : null;
  const details = useCashFlowDetailsQuery(detailFilters);
  const statusLabels: Record<string, string> = { RECONCILED: text.reconciled, CLEARED: t.records.table.compensated, PENDING: t.records.table.pending, VOID: t.records.table.void };
  const money = (value: number) => formatCurrency(value, resolveCurrencySymbol(symbol), currentLang);
  const detailRows = details.data?.details || [];
  const pageCount = Math.max(1, Math.ceil(detailRows.length / perPage));
  const closeDetails = () => { setSelectedPeriod(null); setPage(1); };
  const showVoucher = (row: typeof detailRows[number]) => setVoucher({ id: row.financialRecordId, type: row.flowType === 'entry' ? 'income' : 'expense', concept: row.categoryName || row.description || '', category: 'operational', amount: row.amount, date: row.date, accountId: '', accountName: row.accountName, accountSymbol: symbol, paymentMethod: 'transfer', status: 'confirmed', voucher: row.voucher });

  return <div className="space-y-5">
    <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">{text.title}</h2>
        <div ref={exportMenuRef} className="relative inline-block text-left">
          <Button
            variant="outline"
            size="md"
            disabled={!valid || exportFormat !== null}
            onClick={() => setIsExportMenuOpen((open) => !open)}
            icon={exportFormat ? <Loader2 className="w-4 h-4 animate-spin text-[#462371] dark:text-purple-400" /> : undefined}
            rightIcon={<ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isExportMenuOpen ? 'rotate-180 text-[#462371] dark:text-purple-400' : ''}`} />}
            aria-haspopup="true"
            aria-expanded={isExportMenuOpen}
          >
            {exportFormat ? t.records.exporting : t.records.export}
          </Button>

          {isExportMenuOpen && (
            <div
              role="menu"
              aria-orientation="vertical"
              className="absolute right-0 mt-2 w-60 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-xl p-1.5 z-50 animate-fade-in space-y-1 font-sans"
            >
              <Button
                type="button"
                role="menuitem"
                variant="ghost"
                size="sm"
                fullWidth
                onClick={() => handleSelectExportFormat('csv')}
                className="group justify-start py-2 [&>span]:w-full"
              >
                <span className="flex w-full items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-200/60 dark:border-emerald-800/60 group-hover:scale-105 transition-transform">
                    <FileSpreadsheet className="w-4 h-4" />
                  </span>
                  <span className="flex flex-col flex-1 min-w-0 text-left">
                    <span className="font-bold text-slate-800 dark:text-slate-100 leading-tight truncate">{t.records.exportAsCsv}</span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal leading-tight truncate">{t.records.exportCsvSubtitle}</span>
                  </span>
                </span>
              </Button>
              <Button
                type="button"
                role="menuitem"
                variant="ghost"
                size="sm"
                fullWidth
                onClick={() => handleSelectExportFormat('pdf')}
                className="group justify-start py-2 [&>span]:w-full"
              >
                <span className="flex w-full items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 border border-rose-200/60 dark:border-rose-800/60 group-hover:scale-105 transition-transform">
                    <FileText className="w-4 h-4" />
                  </span>
                  <span className="flex flex-col flex-1 min-w-0 text-left">
                    <span className="font-bold text-slate-800 dark:text-slate-100 leading-tight truncate">{t.records.exportAsPdf}</span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal leading-tight truncate">{t.records.exportPdfSubtitle}</span>
                  </span>
                </span>
              </Button>
            </div>
          )}
        </div>
      </div>
      {exportError && <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">{exportError}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <FormField label={text.start} htmlFor="cash-flow-start"><Input id="cash-flow-start" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} /></FormField>
        <FormField label={text.end} htmlFor="cash-flow-end"><Input id="cash-flow-end" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} /></FormField>
        <FormField label={text.group} htmlFor="cash-flow-group"><Select id="cash-flow-group" value={groupBy} onChange={(e) => setGroupBy(e.target.value as CashFlowGroupBy)}><option value="day">{text.day}</option><option value="week">{text.week}</option><option value="month">{text.month}</option></Select></FormField>
        <FormField label={text.currency} htmlFor="cash-flow-currency"><Select id="cash-flow-currency" value={symbol} onChange={(e) => { setSymbol(e.target.value); setAccountIds([]); }}>{currencies.map((currency) => <option key={currency} value={currency}>{currency}</option>)}</Select></FormField>
        <FormField label={text.method} htmlFor="cash-flow-method"><Select id="cash-flow-method" value={method} onChange={(e) => { setMethod(e.target.value); setAccountIds([]); }}><option value="">{text.all}</option><option value="CASH">CASH</option><option value="BANK">BANK</option><option value="WALLET">WALLET</option><option value="INVESTMENT">INVESTMENT</option></Select></FormField>
        <FormField label={text.cost} htmlFor="cash-flow-cost"><Select id="cash-flow-cost" value={costCenterId} onChange={(e) => setCostCenterId(e.target.value)}><option value="">{text.all}</option>{costCenters.map((center) => <option key={center.id} value={center.id}>{center.name}</option>)}</Select></FormField>
        <FormField label={text.periods} htmlFor="cash-flow-projection"><Input id="cash-flow-projection" type="number" min={1} value={projectionBuckets} disabled={!includeProjection} onChange={(e) => setProjectionBuckets(Number(e.target.value))} /></FormField>
        <div className="flex items-end pb-2"><Switch checked={includeProjection} onChange={setIncludeProjection} label={text.projection} /></div>
      </div>
      <div className="space-y-2"><p className="text-xs font-bold text-slate-700 dark:text-slate-300">{text.account}</p><div className="flex flex-wrap gap-3">{accountsLoading ? <div className="w-full"><LoadingState compact title={text.loading} /></div> : visibleAccounts.length ? visibleAccounts.map((account) => <Checkbox key={account.availabilityAccountId} label={account.accountName} checked={accountIds.includes(account.availabilityAccountId)} onChange={(e) => setAccountIds((ids) => e.target.checked ? [...ids, account.availabilityAccountId] : ids.filter((id) => id !== account.availabilityAccountId))} />) : <p className="text-xs text-slate-500">{text.none}</p>}</div></div>
    </div>
    {!valid ? <p role="alert" className="text-xs text-rose-600">{text.invalid}</p> : report.isLoading ? <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs"><LoadingState title={text.loading} /></div> : report.isError ? <EmptyState title={text.error} description={report.error instanceof Error ? report.error.message : undefined} action={<Button variant="outline" onClick={() => report.refetch()}>{text.retry}</Button>} /> : report.data && <>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <ReportIndicator label={text.opening} amount={report.data.summary.openingBalance} formattedValue={money(report.data.summary.openingBalance)} icon={<Wallet className="w-4 h-4" />} variant="slate" />
        <ReportIndicator label={text.entries} amount={report.data.summary.entries} formattedValue={money(report.data.summary.entries)} icon={<ArrowUpRight className="w-4 h-4" />} variant="emerald" />
        <ReportIndicator label={text.exits} amount={report.data.summary.exits} formattedValue={money(report.data.summary.exits)} icon={<ArrowDownRight className="w-4 h-4" />} variant="rose" />
        <ReportIndicator label={text.net} amount={report.data.summary.net} formattedValue={money(report.data.summary.net)} icon={<TrendingUp className="w-4 h-4" />} variant="purple" />
        <ReportIndicator label={text.closing} amount={report.data.summary.closingBalance} formattedValue={money(report.data.summary.closingBalance)} icon={<Wallet className="w-4 h-4" />} variant="blue" />
      </div>
      {report.data.messages?.map((message, i) => <p key={i} className="text-xs text-slate-600 dark:text-slate-300">{message}</p>)}
      <DataTable toolbar={<h3 className="text-xs font-bold text-slate-700 dark:text-slate-200">{text.series}</h3>}>
        {report.data.series.length === 0 ? <EmptyState icon={<Calendar />} title={text.empty} /> : <Table><TableHeader><TableRow><TableHead>{text.period}</TableHead><TableHead align="right">{text.entries}</TableHead><TableHead align="right">{text.exits}</TableHead><TableHead align="right">{text.net}</TableHead><TableHead align="right">{text.balance}</TableHead><TableHead>{t.common.actions}</TableHead></TableRow></TableHeader><TableBody>{report.data.series.map((row) => <TableRow key={row.period}><TableCell>{formatDateDDMMYYYY(row.period)}</TableCell>{[row.entries, row.exits, row.net, row.runningBalance].map((value, i) => <TableCell key={i} align="right" className={`font-mono tabular-nums ${negativeAmountClass(value)}`}>{money(value)}</TableCell>)}<TableCell><Button size="xs" variant="outline" icon={<Eye className="w-3.5 h-3.5" />} onClick={() => { setPage(1); setSelectedPeriod(row.period); }}>{text.details}</Button></TableCell></TableRow>)}</TableBody></Table>}
      </DataTable>
      {includeProjection && <DataTable toolbar={<h3 className="text-xs font-bold">{report.data.projection.label || text.projected}</h3>}>
        {report.data.projection.message && <p className="p-4 text-xs text-slate-600 dark:text-slate-300">{report.data.projection.message}</p>}
        {report.data.projection.buckets.length > 0 && <Table><TableHeader><TableRow><TableHead>{text.period}</TableHead><TableHead align="right">{text.entries}</TableHead><TableHead align="right">{text.exits}</TableHead><TableHead align="right">{text.net}</TableHead><TableHead align="right">{text.balance}</TableHead></TableRow></TableHeader><TableBody>{report.data.projection.buckets.map((row) => <TableRow key={row.period}><TableCell>{formatDateDDMMYYYY(row.period)}</TableCell>{[row.projectedEntries, row.projectedExits, row.projectedNet, row.projectedBalance].map((value, i) => <TableCell key={i} align="right" className={`font-mono tabular-nums ${negativeAmountClass(value)}`}>{money(value)}</TableCell>)}</TableRow>)}</TableBody></Table>}
      </DataTable>}
    </>}
    <Modal isOpen={Boolean(selectedPeriod)} onClose={closeDetails} size="2xl"><Modal.Header title={text.detailsTitle} subtitle={detailFilters ? `${formatDateDDMMYYYY(detailFilters.startDate)} – ${formatDateDDMMYYYY(detailFilters.endDate)}` : undefined} onClose={closeDetails} /><Modal.Body>
      {details.isLoading ? <LoadingState compact title={text.loading} /> : details.isError ? <EmptyState title={text.detailError} description={details.error instanceof Error ? details.error.message : undefined} action={<Button variant="outline" onClick={() => details.refetch()}>{text.retry}</Button>} /> : !detailRows.length ? <EmptyState title={text.empty} /> : <DataTable pagination={<DataTable.Pagination currentPage={page} totalPages={pageCount} totalItems={detailRows.length} itemsPerPage={perPage} onPageChange={setPage} onItemsPerPageChange={(value) => { setPerPage(value); setPage(1); }} itemsLabel={text.records} pageLabel={text.page} perPageLabel={text.rows} />}><Table><TableHeader><TableRow><TableHead>{text.date}</TableHead><TableHead>{text.description}</TableHead><TableHead>{text.account}</TableHead><TableHead align="right">{text.amount}</TableHead><TableHead>{text.status}</TableHead><TableHead>{text.voucher}</TableHead></TableRow></TableHeader><TableBody>{detailRows.slice((page - 1) * perPage, page * perPage).map((row) => <TableRow key={row.financialRecordId}><TableCell>{formatDateDDMMYYYY(row.date)}</TableCell><TableCell>{row.description || row.categoryName || '—'}</TableCell><TableCell>{row.accountName || '—'}</TableCell><TableCell align="right" className={`font-mono tabular-nums ${negativeAmountClass(row.flowType === 'exit' ? -row.amount : row.amount)}`}>{row.flowType === 'exit' ? '−' : '+'}{money(row.amount)}</TableCell><TableCell><Badge variant="neutral">{statusLabels[row.status.toUpperCase()] || row.status}</Badge></TableCell><TableCell>{row.voucher ? <Button size="xs" variant="outline" icon={<FileText className="w-3.5 h-3.5" />} onClick={() => showVoucher(row)}>{text.voucher}</Button> : '—'}</TableCell></TableRow>)}</TableBody></Table></DataTable>}
    </Modal.Body><Modal.Footer><Button variant="outline" size="md" onClick={closeDetails}>{text.close}</Button></Modal.Footer></Modal>
    {voucher && <VoucherModal isOpen onClose={() => setVoucher(null)} record={voucher} church={church} account={accounts.find((a) => a.name === voucher.accountName)} />}
  </div>;
};
