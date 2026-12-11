import React from 'react';
import {
  ArrowUpRight,
  ArrowDownRight,
  ArrowRightLeft,
  RotateCcw,
  FileText,
  Trash2,
  Receipt,
} from 'lucide-react';
import { FinancialRecord } from '../../types/gloria';
import { useTranslation } from '../../i18n/useTranslation';
import { formatDateDDMMYYYY } from '../../lib/formatters';
import { formatAccountWithOwnSymbol } from '../dashboard/DashboardAvailabilityAccounts';
import { RecordDescriptionCell } from './RecordDescriptionCell';
import {
  DataTable,
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableEmpty,
  TableSkeleton,
  Badge,
  Button,
} from '../ui';

interface RecordsTableProps {
  records: FinancialRecord[];
  accounts: Array<{ id: string; name: string; symbol?: string; color?: string }>;
  currency: string;
  locale: string;
  isLoading: boolean;
  onViewVoucher: (record: FinancialRecord) => void;
  onRequestCancel: (record: FinancialRecord) => void;
  pagination?: React.ReactNode;
}

export const RecordsTable: React.FC<RecordsTableProps> = ({
  records,
  accounts,
  locale,
  isLoading,
  onViewVoucher,
  onRequestCancel,
  pagination,
}) => {
  const { t, currentLang: lang } = useTranslation();

  const getRecordTypeBadge = (type: string) => {
    switch (type) {
      case 'income':
        return (
          <Badge
            variant="success"
            size="sm"
            icon={<ArrowUpRight className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />}
          >
            {t.records.filters.income}
          </Badge>
        );
      case 'expense':
        return (
          <Badge
            variant="danger"
            size="sm"
            icon={<ArrowDownRight className="w-3 h-3 text-rose-600 dark:text-rose-400" />}
          >
            {t.records.filters.outgo}
          </Badge>
        );
      case 'transfer':
        return (
          <Badge
            variant="info"
            size="sm"
            icon={<ArrowRightLeft className="w-3 h-3 text-blue-600 dark:text-blue-400" />}
          >
            {t.records.filters.transfer}
          </Badge>
        );
      case 'reversal':
        return (
          <Badge
            variant="warning"
            size="sm"
            icon={<RotateCcw className="w-3 h-3 text-amber-600 dark:text-amber-400" />}
          >
            {t.records.filters.reversal || 'Estorno'}
          </Badge>
        );
      default:
        return (
          <Badge variant="neutral" size="sm">
            {type}
          </Badge>
        );
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <Badge variant="success" size="sm">
            {t.records.table.compensated}
          </Badge>
        );
      case 'pending':
        return (
          <Badge variant="warning" size="sm">
            {t.records.table.pending}
          </Badge>
        );
      case 'canceled':
      default:
        return (
          <Badge
            variant="neutral"
            size="sm"
            className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-300 dark:border-slate-600 font-bold"
          >
            {t.records.table.void}
          </Badge>
        );
    }
  };

  return (
    <DataTable pagination={pagination}>
      <Table>
        <TableHeader>
          <tr>
            <TableHead>{t.records.table.date}</TableHead>
            <TableHead>{t.records.table.concept}</TableHead>
            <TableHead>{t.records.table.type}</TableHead>
            <TableHead>{t.records.table.account}</TableHead>
            <TableHead align="right">{t.records.table.amount}</TableHead>
            <TableHead align="center">{t.records.table.status}</TableHead>
            <TableHead align="center">{t.records.table.actions}</TableHead>
          </tr>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableSkeleton rows={6} cols={7} />
          ) : records.length === 0 ? (
            <TableEmpty
              icon={<Receipt className="w-8 h-8 text-slate-300 dark:text-slate-600" />}
              title={t.records.table.noData}
              colSpan={7}
            />
          ) : (
            records.map((r) => {
              const account = accounts.find((a) => a.id === r.accountId);
              const isIncome = r.type === 'income';
              const isCanceled = r.status === 'canceled';

              return (
                <TableRow key={r.id} isCanceled={isCanceled}>
                  {/* Date */}
                  <TableCell nowrap className="font-mono text-slate-600 dark:text-slate-300">
                    {formatDateDDMMYYYY(r.date)}
                  </TableCell>

                  {/* Concept & Description */}
                  <TableCell className="min-w-[220px] max-w-sm md:max-w-md lg:max-w-lg align-top">
                    <RecordDescriptionCell
                      concept={r.concept}
                      description={r.description}
                      conceptCategory={r.tag || r.statementCategory || r.notes}
                      costCenterName={r.costCenterName}
                      referenceType={r.referenceType}
                      memberName={r.memberName}
                      contributorLabel={t.records.table.contributor}
                      lang={lang}
                    />
                  </TableCell>

                  {/* Movement Type */}
                  <TableCell nowrap>{getRecordTypeBadge(r.type)}</TableCell>

                  {/* Availability Account */}
                  <TableCell nowrap className="font-medium text-slate-700 dark:text-slate-300">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          backgroundColor:
                            account?.color ||
                            (r.accountType === 'CASH' ? '#3bd501' : '#462371'),
                        }}
                      />
                      <span className="truncate max-w-[170px]" title={r.accountName || account?.name}>
                        {r.accountName || account?.name || 'Conta Corrente'}
                      </span>
                    </div>
                  </TableCell>

                  {/* Amount */}
                  <TableCell align="right" nowrap>
                    <span
                      className={`font-black text-xs font-mono tabular-nums ${
                        isCanceled
                          ? 'text-slate-400 dark:text-slate-500 line-through'
                          : r.type === 'income'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : r.type === 'expense'
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {!isCanceled && r.type === 'income'
                        ? '+'
                        : !isCanceled && r.type === 'expense'
                        ? '-'
                        : ''}
                      {formatAccountWithOwnSymbol(
                        Math.abs(r.amount),
                        r.accountSymbol || account?.symbol,
                        locale
                      )}
                    </span>
                  </TableCell>

                  {/* Status */}
                  <TableCell align="center" nowrap>
                    {getStatusBadge(r.status)}
                  </TableCell>

                  {/* Actions */}
                  <TableCell align="center" nowrap>
                    <div className="flex items-center justify-center gap-1.5">
                      {r.voucher && (
                        <Button
                          variant="outline"
                          size="xs"
                          icon={<FileText className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />}
                          onClick={() => onViewVoucher(r)}
                          title={t.records.table.viewVoucher}
                        >
                          <span className="hidden xl:inline">{t.records.table.viewVoucher}</span>
                        </Button>
                      )}

                      {!isCanceled && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="xs"
                          onClick={() => onRequestCancel(r)}
                          title={t.records.table.cancelRecord}
                          aria-label={t.records.table.cancelRecord}
                          icon={<Trash2 className="w-3.5 h-3.5" />}
                          className="p-1.5! text-slate-400! hover:text-rose-600! hover:bg-rose-50! dark:hover:bg-rose-950/50!"
                        />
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
  );
};
