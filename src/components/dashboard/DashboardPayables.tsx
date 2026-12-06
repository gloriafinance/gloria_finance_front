import React from 'react';
import { Clock, ChevronRight, AlertCircle, ArrowUpRight } from 'lucide-react';
import { ApiPayablesDashboard } from '../../services/dashboardApiService';
import { formatCurrency, formatDateDDMMYYYY } from '../../lib/formatters';
import { useTranslation } from '../../i18n/useTranslation';
import { Button, Badge } from '../ui';

interface DashboardPayablesProps {
  payablesData?: ApiPayablesDashboard;
  currency: string;
  locale: string;
  onNavigateToCommitments: () => void;
}

export const DashboardPayables: React.FC<DashboardPayablesProps> = ({
  payablesData,
  currency,
  locale,
  onNavigateToCommitments,
}) => {
  const { t } = useTranslation();
  const formatMoney = (amount: number) => formatCurrency(amount, currency, locale);

  const totalPayablesPending =
    payablesData?.totalPayableAmount || payablesData?.total || 0;
  const pendingPayablesCount =
    payablesData?.pendingCount || payablesData?.accountPayables?.length || 0;
  const recentPayables = payablesData?.recentPayables || [];

  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4 flex flex-col justify-between font-sans">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
          <div className="space-y-0.5">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-[#FF9E01]" />
              <span>{t.dashboard.payablesTitle}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.dashboard.payablesSubtitle}
            </p>
          </div>
          <Badge variant="warning" size="sm">
            {pendingPayablesCount} {t.dashboard.pendingCount}
          </Badge>
        </div>

        {/* Total to Settle Card */}
        <div className="p-3.5 rounded-xl bg-[#FF9E01]/10 dark:bg-[#FF9E01]/20 border border-[#FF9E01]/30 dark:border-[#FF9E01]/40 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[11px] font-bold text-[#FF9E01] uppercase tracking-wide">
              {t.dashboard.totalToSettle}
            </span>
            <p className="text-[11px] text-[#FF9E01]/80 dark:text-[#FF9E01]">
              Obrigações vencidas e a vencer
            </p>
          </div>
          <span className="text-lg font-black font-mono text-[#321856] dark:text-amber-100 tabular-nums">
            {formatMoney(totalPayablesPending)}
          </span>
        </div>

        {/* List of Recent Payables */}
        <div className="space-y-2 pt-1">
          {recentPayables.length > 0 ? (
            recentPayables.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="font-bold text-slate-800 dark:text-slate-200 truncate">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="truncate">{item.supplier || 'Fornecedor'}</span>
                    <span>·</span>
                    <span className="font-mono">
                      {t.dashboard.dueOn}: {formatDateDDMMYYYY(item.dueDate)}
                    </span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-mono font-bold text-slate-900 dark:text-white block tabular-nums">
                    {formatMoney(item.amount)}
                  </span>
                  <span className="inline-block mt-0.5">
                    {item.status === 'PAID' || item.status === 'paid' ? (
                      <Badge variant="success" size="sm">
                        Pago
                      </Badge>
                    ) : item.status === 'OVERDUE' || item.status === 'overdue' ? (
                      <Badge variant="danger" size="sm">
                        Vencido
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
              <AlertCircle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
              <span>{t.dashboard.noPayables}</span>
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
        className="mt-2 text-[#FF9E01] dark:text-[#FF9E01] border-[#FF9E01]/30 dark:border-[#FF9E01]/40 hover:bg-[#FF9E01]/10 dark:hover:bg-[#FF9E01]/20"
      >
        {t.dashboard.managePayables}
      </Button>
    </div>
  );
};
