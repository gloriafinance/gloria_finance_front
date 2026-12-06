import React from 'react';
import { Landmark, Building2, Coins, CreditCard, Sparkles } from 'lucide-react';
import { ApiAvailabilityAccount } from '../../services/dashboardApiService';
import { useTranslation } from '../../i18n/useTranslation';
import { CurrencyFormatter, isSameCurrency, resolveCurrencySymbol } from '../../lib/formatters';

interface DashboardAvailabilityAccountsProps {
  accounts: ApiAvailabilityAccount[];
  locale?: string;
  baseCurrency?: string;
}

export function formatAccountWithOwnSymbol(
  amount: number,
  symbol?: string,
  locale: string = 'pt-BR'
): string {
  if (locale) {
    CurrencyFormatter.updateLocale(locale);
  }
  return CurrencyFormatter.formatCurrency(amount, symbol);
}

export const DashboardAvailabilityAccounts: React.FC<DashboardAvailabilityAccountsProps> = ({
  accounts,
  locale = 'pt-BR',
  baseCurrency = 'R$',
}) => {
  const { t } = useTranslation();
  const defaultSymbol = resolveCurrencySymbol(baseCurrency);

  const bankAccounts = accounts.filter((a) => a.accountType === 'BANK');
  const cashAccounts = accounts.filter((a) => a.accountType === 'CASH');

  const bankTotalBySymbol = bankAccounts.reduce((acc, a) => {
    const sym = resolveCurrencySymbol(a.symbol || defaultSymbol);
    acc[sym] = (acc[sym] || 0) + (a.balance || 0);
    return acc;
  }, {} as Record<string, number>);

  const cashTotalBySymbol = cashAccounts.reduce((acc, a) => {
    const sym = resolveCurrencySymbol(a.symbol || defaultSymbol);
    acc[sym] = (acc[sym] || 0) + (a.balance || 0);
    return acc;
  }, {} as Record<string, number>);

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'BANK':
        return <Building2 className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />;
      case 'CASH':
        return <Coins className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
      case 'INVESTMENT':
        return <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />;
      default:
        return <CreditCard className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  const getAccountTypeLabel = (type: string) => {
    switch (type) {
      case 'BANK':
        return t.dashboard.bankAccount || 'Conta Bancária';
      case 'CASH':
        return t.dashboard.cashFund || 'Fundo Fixo / Caixa';
      case 'INVESTMENT':
        return t.dashboard.investment || 'Investimento';
      case 'WALLET':
        return t.dashboard.digitalWallet || 'Carteira Digital';
      default:
        return type;
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-4 font-sans">
      {/* Header with Subtitles and Category Totals */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/80 pb-3">
        <div className="space-y-0.5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Landmark className="w-4 h-4 text-[#462371] dark:text-purple-400" />
            <span>{t.dashboard.availabilityAccountsTitle}</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Saldos em moeda original e conciliação contábil em tempo real
          </p>
        </div>

        {/* Aggregated Totals Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <div className="px-3 py-1 rounded-xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200/60 dark:border-purple-800/60 flex items-center gap-1.5">
            <span className="text-[11px] font-sans font-bold text-[#462371] dark:text-purple-300">
              {t.dashboard.banksTotal}:
            </span>
            <strong className="text-slate-900 dark:text-white">
              {Object.entries(bankTotalBySymbol).length > 0
                ? Object.entries(bankTotalBySymbol)
                    .map(([sym, amt]) => formatAccountWithOwnSymbol(Number(amt), sym, locale))
                    .join(' · ')
                : formatAccountWithOwnSymbol(0, defaultSymbol, locale)}
            </strong>
          </div>

          <div className="px-3 py-1 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/60 flex items-center gap-1.5">
            <span className="text-[11px] font-sans font-bold text-emerald-800 dark:text-emerald-300">
              {t.dashboard.cashTotal}:
            </span>
            <strong className="text-slate-900 dark:text-white">
              {Object.entries(cashTotalBySymbol).length > 0
                ? Object.entries(cashTotalBySymbol)
                    .map(([sym, amt]) => formatAccountWithOwnSymbol(Number(amt), sym, locale))
                    .join(' · ')
                : formatAccountWithOwnSymbol(0, defaultSymbol, locale)}
            </strong>
          </div>
        </div>
      </div>

      {/* Compact Multi-Currency Accounts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {accounts.length > 0 ? (
          accounts.map((account) => {
            const sourceInstruction = account.source?.bankInstruction;
            const subtitle = sourceInstruction?.account
              ? `Ag: ${sourceInstruction.agency || '0001'} · Cta: ${sourceInstruction.account}`
              : account.source?.name || account.source?.tag || 'Conta Corrente';

            const accountCurrency = resolveCurrencySymbol(account.symbol || defaultSymbol);
            const isForeignCurrency = !isSameCurrency(accountCurrency, defaultSymbol);

            return (
              <div
                key={account.availabilityAccountId}
                className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between gap-2.5 shadow-2xs"
              >
                {/* Account info + Type badge */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {getAccountIcon(account.accountType)}
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">
                        {account.accountName}
                      </h4>
                    </div>
                    {/* Currency Tag */}
                    <span
                      className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded border shrink-0 ${
                        isForeignCurrency
                          ? 'bg-[#FF9E01]/10 dark:bg-[#FF9E01]/20 text-[#FF9E01] border-[#FF9E01]/30'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {account.symbol || baseCurrency}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate">
                    {subtitle}
                  </p>
                </div>

                {/* Balance Row */}
                <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-baseline justify-between gap-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    {getAccountTypeLabel(account.accountType)}
                  </span>
                  <span className="font-mono font-bold text-sm text-slate-900 dark:text-white tabular-nums">
                    {formatAccountWithOwnSymbol(account.balance || 0, account.symbol, locale)}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-8 text-center text-slate-400 text-xs italic">
            Nenhuma conta de disponibilidade configurada na tesouraria.
          </div>
        )}
      </div>
    </div>
  );
};
