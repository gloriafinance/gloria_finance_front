import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  Coins,
  CreditCard,
  Landmark,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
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
import { Badge, Button, ConfirmDialog, EmptyState, LoadingState } from '../ui';
import { useMountEffect } from '../../hooks/use-mount-effect';
import { asaasIntegrationCopy } from '../../i18n/asaasIntegration';
import { useAuthStore } from '../../store/useAuthStore';
import { isBrazilCountry } from '../../lib/countries';
import { AsaasHowItWorksModal } from '../integrations/AsaasHowItWorksModal';
import { AvailabilityAccountCreateModal } from './AvailabilityAccountCreateModal';
import { AvailabilityAccountEditModal } from './AvailabilityAccountEditModal';
import type {
  CreateAvailabilityAccountInput,
  UpdateAvailabilityAccountInput,
} from '../../hooks/useFinancialRecordsApiQueries';

interface AccountsTabProps {
  accounts: ApiAvailabilityAccount[];
  isLoading: boolean;
  error: unknown;
  onRetry: () => void;
  onCreateAccount: (input: CreateAvailabilityAccountInput) => Promise<unknown>;
  isCreatingAccount: boolean;
  onUpdateAccount: (input: UpdateAvailabilityAccountInput) => Promise<unknown>;
  isUpdatingAccount: boolean;
  onDeleteAccount: (availabilityAccountId: string) => Promise<unknown>;
  isDeletingAccount: boolean;
  church: ChurchTenant;
}

export const AccountsTab: React.FC<AccountsTabProps> = ({
  accounts,
  isLoading,
  error,
  onRetry,
  onCreateAccount,
  isCreatingAccount,
  onUpdateAccount,
  isUpdatingAccount,
  onDeleteAccount,
  isDeletingAccount,
  church,
}) => {
  const { t, currentLang } = useTranslation();
  const text = t.financialConfiguration;
  const asaasCopy = asaasIntegrationCopy[currentLang];
  const navigate = useNavigate();
  const authCountry = useAuthStore((state) => state.country);
  const knownCountries = [authCountry, church.country].filter(Boolean);
  const isBrazil =
    knownCountries.length > 0 && knownCountries.every(isBrazilCountry);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAsaasHowOpen, setIsAsaasHowOpen] = useState(false);
  const [editingAccount, setEditingAccount] =
    useState<ApiAvailabilityAccount | null>(null);
  const [deletingAccount, setDeletingAccount] =
    useState<ApiAvailabilityAccount | null>(null);
  const [deleteError, setDeleteError] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeout = useRef<number | null>(null);

  const showToast = (message: string) => {
    if (toastTimeout.current) window.clearTimeout(toastTimeout.current);
    setToastMessage(message);
    toastTimeout.current = window.setTimeout(() => setToastMessage(null), 3500);
  };

  useMountEffect(() => () => {
    if (toastTimeout.current) window.clearTimeout(toastTimeout.current);
  });

  const handleCreate = async (input: CreateAvailabilityAccountInput) => {
    const result = await onCreateAccount(input);
    showToast(text.accountsCreateSuccess);
    return result;
  };

  const handleUpdate = async (input: UpdateAvailabilityAccountInput) => {
    const result = await onUpdateAccount(input);
    showToast(text.accountsUpdateSuccess);
    return result;
  };

  const handleDelete = async () => {
    if (!deletingAccount || isDeletingAccount) return;

    setDeleteError('');

    try {
      await onDeleteAccount(deletingAccount.availabilityAccountId);
      if (
        editingAccount?.availabilityAccountId ===
        deletingAccount.availabilityAccountId
      ) {
        setEditingAccount(null);
      }
      setDeletingAccount(null);
      showToast(text.accountsDeleteSuccess);
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      setDeleteError(
        /movement|movimiento|movimenta/i.test(message)
          ? text.accountsDeleteHasMovements
          : message && message !== 'AUTH_REQUIRED'
            ? message
            : text.accountsDeleteError
      );
    }
  };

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
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-xs text-white shadow-xl animate-fade-in">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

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
        <Button
          variant="primary"
          size="md"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setIsCreateOpen(true)}
          disabled={isLoading}
        >
          {text.accountsNew}
        </Button>
      </header>

      {/* Asaas / Gateway Connection Banner (Brazil only) */}
      {isBrazil && (
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 text-xs sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-blue-600 p-2.5 font-bold text-white">
            ASAAS
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-bold text-blue-950">
                {text.accountsAsaasTitle}
              </h4>
              <Badge
                variant={church.asaasConnect ? 'success' : 'warning'}
                size="sm"
              >
                {church.asaasConnect
                  ? text.accountsAsaasConnected
                  : text.accountsAsaasDisconnected}
              </Badge>
            </div>
            <p className="mt-0.5 text-blue-800/80">
              {text.accountsAsaasDescription}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => setIsAsaasHowOpen(true)}
          >
            {asaasCopy.ctaHow}
          </Button>
          <Button
            type="button"
            variant={church.asaasConnect ? 'success' : 'primary'}
            size="md"
            onClick={() => navigate('/settings/integrations/asaas')}
          >
            {church.asaasConnect
              ? asaasCopy.ctaConnected
              : asaasCopy.ctaConnect}
          </Button>
        </div>
      </div>
      )}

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
          action={(
            <Button
              variant="primary"
              size="sm"
              icon={<Plus className="w-3.5 h-3.5" />}
              onClick={() => setIsCreateOpen(true)}
            >
              {text.accountsNew}
            </Button>
          )}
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

                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <Button
                    variant="danger"
                    size="xs"
                    icon={<Trash2 className="h-3.5 w-3.5" />}
                    onClick={() => {
                      setDeleteError('');
                      setDeletingAccount(account);
                    }}
                    disabled={isUpdatingAccount || isDeletingAccount}
                  >
                    {text.accountsDelete}
                  </Button>
                  <Button
                    variant="primary"
                    size="xs"
                    icon={<Pencil className="h-3.5 w-3.5" />}
                    onClick={() => setEditingAccount(account)}
                    disabled={isUpdatingAccount || isDeletingAccount}
                  >
                    {text.accountsEdit}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <AsaasHowItWorksModal
        isOpen={isAsaasHowOpen}
        onClose={() => setIsAsaasHowOpen(false)}
        onConnect={() => {
          setIsAsaasHowOpen(false);
          navigate('/settings/integrations/asaas');
        }}
        connected={Boolean(church.asaasConnect)}
      />

      {isCreateOpen && (
        <AvailabilityAccountCreateModal
          defaultSymbol={baseSymbol}
          isSaving={isCreatingAccount}
          onClose={() => setIsCreateOpen(false)}
          onSave={handleCreate}
        />
      )}

      {deletingAccount && (
        <ConfirmDialog
          isOpen
          onClose={() => {
            if (!isDeletingAccount) {
              setDeletingAccount(null);
              setDeleteError('');
            }
          }}
          onConfirm={handleDelete}
          title={text.accountsDeleteTitle}
          description={
            <div className="space-y-2">
              <p>
                {text.accountsDeleteDescription.replace(
                  '{name}',
                  deletingAccount.accountName
                )}
              </p>
              {deleteError && (
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {deleteError}
                </p>
              )}
            </div>
          }
          confirmText={text.accountsDeleteConfirm}
          cancelText={t.common.cancel}
          variant="danger"
          isLoading={isDeletingAccount}
          closeOnBackdropClick={false}
        />
      )}

      {editingAccount && (
        <AvailabilityAccountEditModal
          key={editingAccount.availabilityAccountId}
          account={editingAccount}
          typeLabel={getAccountTypeLabel(editingAccount.accountType)}
          balanceText={formatBalance(editingAccount)}
          isSaving={isUpdatingAccount}
          onClose={() => setEditingAccount(null)}
          onSave={handleUpdate}
        />
      )}
    </section>
  );
};
