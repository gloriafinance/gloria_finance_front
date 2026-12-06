import React from 'react';
import { HandCoins, ChevronRight, CheckCircle2 } from 'lucide-react';
import { ApiReceivablesDashboard } from '../../services/dashboardApiService';
import { formatCurrency } from '../../lib/formatters';
import { useTranslation } from '../../i18n/useTranslation';
import { Button, Badge } from '../ui';

interface DashboardReceivablesProps {
  receivablesData?: ApiReceivablesDashboard;
  currency: string;
  locale: string;
  onNavigateToCommitments: () => void;
}

export const DashboardReceivables: React.FC<DashboardReceivablesProps> = ({
  receivablesData,
  currency,
  locale,
  onNavigateToCommitments,
}) => {
  const { t } = useTranslation();
  const formatMoney = (amount: number) => formatCurrency(amount, currency, locale);

  const totalReceivablesAmount = receivablesData?.totalReceivableAmount || 0;
  const pendingReceivablesCount = receivablesData?.pendingCount || 0;
  const receivedReceivablesAmount = receivablesData?.receivedThisMonth || 0;
  const loansList = receivablesData?.loans || [];

  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4 flex flex-col justify-between font-sans">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
          <div className="space-y-0.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HandCoins className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t.dashboard.receivablesTitle}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.receivablesSubtitle}
            </p>
          </div>
          <Badge variant="success" size="sm">
            {pendingReceivablesCount} {t.dashboard.pendingCount}
          </Badge>
        </div>

        {/* 2-Col Balance Cards */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/40 space-y-1">
            <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wide block">
              {t.dashboard.totalPending}
            </span>
            <span className="text-lg font-black font-mono text-emerald-900 dark:text-emerald-200 block tabular-nums">
              {formatMoney(totalReceivablesAmount)}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-1">
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide block">
              {t.dashboard.collectedLiquidated}
            </span>
            <span className="text-lg font-black font-mono text-slate-900 dark:text-white block tabular-nums">
              {formatMoney(receivedReceivablesAmount)}
            </span>
          </div>
        </div>

        {/* List of Recent Receivables / Loans */}
        <div className="space-y-2 pt-1">
          {loansList.length > 0 ? (
            loansList.slice(0, 4).map((loan) => (
              <div
                key={loan.accountReceivableId}
                className="p-3 rounded-xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="font-bold text-slate-800 dark:text-slate-200 truncate">
                    {loan.description}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {t.dashboard.debtor}:{' '}
                    <strong className="text-slate-700 dark:text-slate-300 font-semibold">
                      {loan.debtorName}
                    </strong>
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-mono font-bold text-slate-900 dark:text-white block tabular-nums">
                    {loan.symbol}{' '}
                    {(loan.amountPending > 0 ? loan.amountPending : loan.amountTotal).toLocaleString(
                      locale,
                      { minimumFractionDigits: 2 }
                    )}
                  </span>
                  <span className="inline-block mt-0.5">
                    {loan.status === 'PAID' ? (
                      <Badge variant="success" size="sm">
                        Liquidado
                      </Badge>
                    ) : (
                      <Badge variant="warning" size="sm">
                        Pendente
                      </Badge>
                    )}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="p-6 text-center text-slate-400 text-xs italic flex flex-col items-center gap-1.5">
              <CheckCircle2 className="w-5 h-5 text-slate-300 dark:text-slate-600" />
              <span>{t.dashboard.noReceivables}</span>
            </div>
          )}
        </div>
      </div>

      <Button
        variant="outline"
        size="sm"
        fullWidth
        onClick={onNavigateToCommitments}
        icon={<ChevronRight className="w-3.5 h-3.5" />}
        iconPosition="right"
        className="mt-2 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
      >
        {t.dashboard.viewAllReceivables}
      </Button>
    </div>
  );
};
