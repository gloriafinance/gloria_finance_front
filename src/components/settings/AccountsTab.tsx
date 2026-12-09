import React from 'react';
import {
  Building2,
  Coins,
  CreditCard,
  Landmark,
  Sparkles,
  Wallet,
} from 'lucide-react';
import type { ChurchTenant } from '../../types/gloria';
import type { ApiAvailabilityAccount } from '../../services/dashboardApiService';
import { useTranslation } from '../../i18n/useTranslation';
import {
  formatCurrency,
  getCurrencySymbol,
  getLocaleForSymbol,
  isSameCurrency,
  negativeAmountClass,
  resolveCurrencySymbol,
} from '../../lib/formatters';
import { Badge, Button, EmptyState, LoadingState } from '../ui';

interface AccountsTabProps {
  accounts: ApiAvailabilityAccount[];
  isLoading: boolean;
  error: unknown;
  onRetry: () => void;
  church: ChurchTenant;
  onUpdateChurch: (updated: ChurchTenant) => void;
}

export const AccountsTab: React.FC<AccountsTabProps> = ({
  accounts,
  isLoading,
  error,
  onRetry,
  church,
  onUpdateChurch,
}) => {
  const { t, currentLang } = useTranslation();
  const text = t.financialConfiguration;

  const baseSymbol = resolveCurrencySymbol(
    church.symbolFormatMoney || church.currency
  );

  const getAccountIcon = (type: string) => {
    const baseClass = 'mt-0.5 h-4 w-4 shrink-0';
    switch (type) {
      case 'BANK':
        return (
          <Building2
            className={`${baseClass} text-[#462371] dark:text-purple-300`}
          />
        );
      case 'CASH':
        return (
          <Coins
            className={`${baseClass} text-emerald-600 dark:text-emerald-400`}
          />
        );
      case 'INVESTMENT':
        return (
          <Sparkles className={`${baseClass} text-blue-600 dark:text-blue-400`} />
        );
      case 'WALLET':
        return (
          <Wallet className={`${baseClass} text-sky-600 dark:text-sky-400`} />
        );
      default:
        return (
          <CreditCard
            className={`${baseClass} text-slate-500 dark:text-slate-400`}
          />
        );
    }
  };

  const getAccountTypeLabel = (type: string) => {
    switch (type) {
      case 'BANK':
        return text.accountsBank;
      case 'CASH':
        return text.accountsCash;
      case 'INVESTMENT':
        return text.accountsInvestment;
      case 'WALLET':
        return text.accountsWallet;
      default:
        return type;
    }
  };

  const formatBalance = (account: ApiAvailabilityAccount) => {
    const symbol = resolveCurrencySymbol(account.symbol || baseSymbol);
    return formatCurrency(
      account.balance ?? 0,
      symbol,
      getLocaleForSymbol(symbol)
    );
  };

  const formatDate = (value?: string) => {
    if (!value) return null;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat(currentLang, { dateStyle: 'medium' }).format(
      date
    );
  };

  const renderAccountMeta = (account: ApiAvailabilityAccount) => {
    const instruction = account.source?.bankInstruction;
    const parts: string[] = [];

    if (account.source?.name && account.source.name !== account.accountName) {
      parts.push(account.source.name);
    }
    if (instruction?.agency) {
      parts.push(`${text.accountsAgency}: ${instruction.agency}`);
    }
    if (instruction?.account) {
      parts.push(`${text.accountsNumber}: ${instruction.account}`);
    }

    if (parts.length === 0 && account.source?.tag) {
      parts.push(account.source.tag);
    }

    return parts;
  };

  return (
    <section className="space-y-4">
      <header className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {text.accountsTitle}
            </h2>
            {!isLoading && !error && (
              <Badge variant="neutral" size="xs">
                {accounts.length} {text.accountsCountUnit}
              </Badge>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {text.accountsSubtitle}
          </p>
        </div>
      </header>

      {isLoading ? (
        <LoadingState compact title={text.accountsLoading} />
      ) : error ? (
        <EmptyState
          icon={<Landmark className="h-5 w-5" />}
          title={text.accountsErrorTitle}
          description={text.accountsErrorDescription}
          action={(
            <Button variant="outline" size="sm" onClick={onRetry}>
              {text.accountsRetry}
            </Button>
          )}
        />
      ) : accounts.length === 0 ? (
        <EmptyState
          icon={<Landmark className="h-5 w-5" />}
          title={text.accountsEmptyTitle}
          description={text.accountsEmptyDescription}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {accounts.map((account) => {
            const symbol = resolveCurrencySymbol(account.symbol || baseSymbol);
            const isForeignCurrency = !isSameCurrency(symbol, baseSymbol);
            const meta = renderAccountMeta(account);
            const lastMove = formatDate(account.lastMove);

            return (
              <article
                key={account.availabilityAccountId}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-start gap-2">
                    {getAccountIcon(account.accountType)}
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                        {account.accountName}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {getAccountTypeLabel(account.accountType)}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={account.active ? 'success' : 'neutral'}
                    size="xs"
                  >
                    {account.active
                      ? text.accountsActive
                      : text.accountsInactive}
                  </Badge>
                </div>

                {meta.length > 0 && (
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {meta.join(' · ')}
                  </p>
                )}

                <div className="mt-auto flex items-end justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      {text.accountsBalance}
                    </p>
                    <p
                      className={`font-mono text-base font-bold tabular-nums ${
                        negativeAmountClass(account.balance ?? 0) ||
                        'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {formatBalance(account)}
                    </p>
                  </div>
                  {isForeignCurrency && (
                    <Badge variant="warning" size="xs">
                      {getCurrencySymbol(symbol)}
                    </Badge>
                  )}
                </div>

                {lastMove && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {text.accountsLastMove}: {lastMove}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Asaas / Gateway Connection Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-blue-600 text-white font-bold">ASAAS</div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-blue-950 text-sm">
                Pasarela Bancaria Asaas / PIX Automatizada
              </h4>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${church.asaasConnect ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300'}`}>
                {church.asaasConnect ? 'Conectado a Asaas' : 'Desconectado'}
              </span>
            </div>
            <p className="text-blue-800/80 mt-0.5">
              Endpoint: <code>/api/v1/bank/asaas/connect</code>. Sincronización de cobranzas bancarias, PIX y conciliación de cuentas por cobrar.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            const nextState = !church.asaasConnect;
            onUpdateChurch({ ...church, asaasConnect: nextState });
          }}
          className={`px-4 py-2 rounded-xl font-bold shrink-0 shadow-sm transition-colors ${church.asaasConnect ? 'bg-[#3bd501] hover:bg-[#32b901] text-slate-900' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}
        >
          {church.asaasConnect ? 'Cuenta Conectada (Activa)' : 'Conectar Asaas'}
        </button>
      </div>
    </section>
  );
};
