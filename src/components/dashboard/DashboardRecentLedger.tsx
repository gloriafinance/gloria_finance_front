import React from 'react';
import { Receipt, ChevronRight, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { FinancialRecord } from '../../types/gloria';
import { formatCurrency, formatDateDDMMYYYY } from '../../lib/formatters';
import { useTranslation } from '../../i18n/useTranslation';
import { Button } from '../ui';

interface DashboardRecentLedgerProps {
  records: FinancialRecord[];
  currency: string;
  locale: string;
  onNavigateToRecords: () => void;
}

export const DashboardRecentLedger: React.FC<DashboardRecentLedgerProps> = ({
  records,
  currency,
  locale,
  onNavigateToRecords,
}) => {
  const { t } = useTranslation();
  const formatMoney = (amount: number) => formatCurrency(amount, currency, locale);

  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4 font-sans">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
        <div className="space-y-0.5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Receipt className="w-4 h-4 text-[#462371] dark:text-purple-400" />
            <span>{t.dashboard.ledgerTitle}</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.dashboard.ledgerSubtitle}
          </p>
        </div>

        <Button
          variant="ghost"
          size="xs"
          onClick={onNavigateToRecords}
          icon={<ChevronRight className="w-3.5 h-3.5" />}
          iconPosition="right"
          className="text-[#462371] dark:text-purple-400 font-bold hover:bg-purple-50 dark:hover:bg-purple-950/50"
        >
          {t.dashboard.viewFullLedger}
        </Button>
      </div>

      <div className="space-y-2">
        {records.length > 0 ? (
          records.slice(0, 6).map((rec) => {
            const isIncome = rec.type === 'income';
            return (
              <div
                key={rec.id}
                className="p-3 rounded-xl border border-slate-200/70 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`p-2 rounded-xl shrink-0 ${
                      isIncome
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400'
                        : 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400'
                    }`}
                  >
                    {isIncome ? (
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="font-bold text-slate-800 dark:text-slate-200 truncate">
                      {rec.concept}
                    </p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                      {formatDateDDMMYYYY(rec.date)} ·{' '}
                      <span className="capitalize">{rec.category}</span>
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p
                    className={`font-mono font-bold tabular-nums ${
                      isIncome
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {isIncome ? '+' : '-'}
                    {formatMoney(rec.amount)}
                  </p>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">
                    {rec.paymentMethod}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center text-slate-400 text-xs italic bg-slate-50/50 dark:bg-slate-800/30 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
            {t.dashboard.noLedgerRecords}
          </div>
        )}
      </div>
    </div>
  );
};
