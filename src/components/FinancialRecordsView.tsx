import React, { useState } from 'react';
import { FinancialRecord, BankAccount, ChurchTenant } from '../types/gloria';
import { VoucherModal } from './VoucherModal';
import { RecordsHeader } from './records/RecordsHeader';
import { RecordsFiltersBar, RecordsFilterState } from './records/RecordsFiltersBar';
import { RecordsTable } from './records/RecordsTable';
import { CancelRecordConfirmModal } from './records/CancelRecordConfirmModal';
import { DataTable } from './ui';
import { useTranslation } from '../i18n/useTranslation';

interface FinancialRecordsViewProps {
  records: FinancialRecord[];
  accounts: BankAccount[];
  concepts?: Array<{ id: string; name: string }>;
  church: ChurchTenant;
  isLoading?: boolean;
  isFetching?: boolean;
  filters: RecordsFilterState;
  currentPage: number;
  perPage: number;
  totalRecords: number;
  hasMore: boolean;
  onFilterChange: (filters: Partial<RecordsFilterState>) => void;
  onClearFilters: () => void;
  onPageChange: (newPage: number) => void;
  onPerPageChange: (newPerPage: number) => void;
  onRefresh?: () => void;
  onOpenAddRecord: () => void;
  onCancelRecord: (id: string) => Promise<any> | void;
  isCancelingRecord?: boolean;
  onExport: (format: 'csv' | 'pdf') => void;
  isExporting?: boolean;
}

export const FinancialRecordsView: React.FC<FinancialRecordsViewProps> = ({
  records,
  accounts,
  concepts = [],
  church,
  isLoading = false,
  isFetching = false,
  filters,
  currentPage,
  perPage,
  totalRecords,
  hasMore,
  onFilterChange,
  onClearFilters,
  onPageChange,
  onPerPageChange,
  onRefresh,
  onOpenAddRecord,
  onCancelRecord,
  isCancelingRecord = false,
  onExport,
  isExporting = false,
}) => {
  const { t } = useTranslation();
  const [selectedRecordForVoucher, setSelectedRecordForVoucher] = useState<FinancialRecord | null>(null);
  const [recordToCancel, setRecordToCancel] = useState<FinancialRecord | null>(null);
  const [cancelError, setCancelError] = useState<string | null>(null);

  const activeCurrency = church.symbolFormatMoney || church.currency || 'BRL';
  const activeLocale = church.lang || 'pt-BR';

  // Calculate filtered income/expense for the quick KPIs
  const totalFilteredIncome = records
    .filter((r) => r.type === 'income' && r.status === 'confirmed')
    .reduce((sum, r) => sum + r.amount, 0);

  const totalFilteredExpense = records
    .filter((r) => r.type === 'expense' && r.status === 'confirmed')
    .reduce((sum, r) => sum + r.amount, 0);

  const netResult = totalFilteredIncome - totalFilteredExpense;

  const handleConfirmCancel = async (id: string) => {
    setCancelError(null);
    try {
      await onCancelRecord(id);
      setRecordToCancel(null);
    } catch (error) {
      setCancelError(error instanceof Error && !(error instanceof TypeError) && error.message !== 'AUTH_REQUIRED' && error.message
        ? error.message
        : t.records.cancelModal.error);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Header with Title, Actions & Quick KPIs */}
      <RecordsHeader
        totalIncome={totalFilteredIncome}
        totalExpense={totalFilteredExpense}
        netResult={netResult}
        currency={activeCurrency}
        locale={activeLocale}
        isFetching={isFetching}
        isExporting={isExporting}
        onRefresh={onRefresh}
        onOpenAddRecord={onOpenAddRecord}
        onExport={onExport}
      />

      {/* 2. Debounced Filters Bar with API Dropdowns */}
      <RecordsFiltersBar
        filters={filters}
        accounts={accounts}
        concepts={concepts}
        onFilterChange={onFilterChange}
        onClearFilters={onClearFilters}
      />

      {/* 3. Table of Records with Docked Pagination */}
      <RecordsTable
        records={records}
        accounts={accounts}
        currency={activeCurrency}
        locale={activeLocale}
        isLoading={isLoading}
        onViewVoucher={(record) => setSelectedRecordForVoucher(record)}
        onRequestCancel={(record) => { setCancelError(null); setRecordToCancel(record); }}
        pagination={
          <DataTable.Pagination
            currentPage={currentPage}
            totalPages={Math.max(1, Math.ceil(totalRecords / perPage))}
            totalItems={totalRecords}
            itemsPerPage={perPage}
            onPageChange={onPageChange}
            onItemsPerPageChange={onPerPageChange}
            itemsLabel={t.records.pagination.results}
            pageLabel={t.records.pagination.page}
            perPageLabel={t.records.pagination.rowsPerPage}
          />
        }
      />

      {/* Voucher Modal */}
      {selectedRecordForVoucher && (
        <VoucherModal
          isOpen={true}
          record={selectedRecordForVoucher}
          account={accounts.find((a) => a.id === selectedRecordForVoucher.accountId)}
          church={church}
          onClose={() => setSelectedRecordForVoucher(null)}
        />
      )}

      {/* Cancel Confirmation Modal */}
      {recordToCancel && (
        <CancelRecordConfirmModal
          record={recordToCancel}
          isCanceling={isCancelingRecord}
          error={cancelError}
          onConfirm={handleConfirmCancel}
          onClose={() => setRecordToCancel(null)}
        />
      )}
    </div>
  );
};
