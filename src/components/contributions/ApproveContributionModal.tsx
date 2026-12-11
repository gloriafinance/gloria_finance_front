import { CheckCircle2 } from 'lucide-react';
import React, { useState } from 'react';
import type { ContributionCopy } from '../../i18n/contributions';
import { formatCurrency } from '../../lib/formatters';
import type { ApiAvailabilityAccount } from '../../services/dashboardApiService';
import type { Contribution } from '../../services/contributionsApiService';
import { Button, FormField, Modal, SearchableSelect } from '../ui';

interface ApproveContributionModalProps {
  contribution: Contribution | null;
  accounts: ApiAvailabilityAccount[];
  accountsLoading: boolean;
  isLoading: boolean;
  error: string;
  copy: ContributionCopy;
  defaultSymbol: string;
  onClose: () => void;
  onConfirm: (availabilityAccountId: string) => void;
}

export const ApproveContributionModal: React.FC<
  ApproveContributionModalProps
> = ({
  contribution,
  accounts,
  accountsLoading,
  isLoading,
  error,
  copy,
  defaultSymbol,
  onClose,
  onConfirm,
}) => {
  const [accountId, setAccountId] = useState('');
  const [accountError, setAccountError] = useState('');

  if (!contribution) return null;

  const symbol =
    contribution.availabilityAccount?.symbol || defaultSymbol;

  const handleConfirm = () => {
    if (!accountId) {
      setAccountError(copy.actions.accountRequired);
      return;
    }
    setAccountError('');
    onConfirm(accountId);
  };

  return (
    <Modal
      isOpen={Boolean(contribution)}
      onClose={onClose}
      size="lg"
      closeOnBackdropClick={false}
      closeOnEsc={!isLoading}
    >
      <Modal.Header
        title={copy.actions.approveTitle}
        subtitle={copy.actions.approveSubtitle}
        icon={<CheckCircle2 className="h-5 w-5" />}
        onClose={onClose}
      />

      <Modal.Body className="space-y-4">
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <p className="text-xs font-bold text-slate-900 dark:text-white">
            {contribution.member?.name || '—'}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            {contribution.financeConcept?.name || '—'}
          </p>
          <p className="mt-2 font-mono text-lg font-black tabular-nums text-slate-900 dark:text-white">
            {formatCurrency(contribution.amount, symbol)}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-[11px] text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
          >
            {error}
          </div>
        )}

        <FormField
          label={copy.actions.account}
          htmlFor="contribution-approve-account"
          required
          error={accountError}
          hint={
            accounts.length === 0 && !accountsLoading
              ? copy.actions.noAccounts
              : undefined
          }
        >
          <SearchableSelect
            id="contribution-approve-account"
            ariaLabel={copy.actions.account}
            value={accountId}
            onChange={(value) => {
              setAccountId(value);
              if (accountError) setAccountError('');
            }}
            options={accounts.map((account) => ({
              value: account.availabilityAccountId,
              label: account.accountName,
              sublabel: account.symbol,
            }))}
            placeholder={copy.actions.accountPlaceholder}
            searchable
            clearable={false}
            isLoading={accountsLoading}
            loadingText={copy.table.loading}
            disabled={isLoading || accounts.length === 0}
            hasError={Boolean(accountError)}
          />
        </FormField>
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="outline"
          size="md"
          onClick={onClose}
          disabled={isLoading}
        >
          {copy.actions.cancel}
        </Button>
        <Button
          variant="primary"
          size="md"
          onClick={handleConfirm}
          isLoading={isLoading}
          disabled={accountsLoading || accounts.length === 0}
        >
          {copy.actions.approveConfirm}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
