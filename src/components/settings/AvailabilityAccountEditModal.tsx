import React, { useState } from 'react';
import { AlertTriangle, Landmark } from 'lucide-react';
import type { ApiAvailabilityAccount } from '../../services/dashboardApiService';
import type { UpdateAvailabilityAccountInput } from '../../hooks/useFinancialRecordsApiQueries';
import { useTranslation } from '../../i18n/useTranslation';
import { negativeAmountClass } from '../../lib/formatters';
import { Badge, Button, FormField, Input, Modal, Switch } from '../ui';

interface AvailabilityAccountEditModalProps {
  account: ApiAvailabilityAccount;
  typeLabel: string;
  balanceText: string;
  isSaving: boolean;
  onClose: () => void;
  onSave: (input: UpdateAvailabilityAccountInput) => Promise<unknown>;
}

export const AvailabilityAccountEditModal: React.FC<
  AvailabilityAccountEditModalProps
> = ({ account, typeLabel, balanceText, isSaving, onClose, onSave }) => {
  const { t } = useTranslation();
  const text = t.financialConfiguration;
  const [name, setName] = useState(account.accountName || '');
  const [isActive, setIsActive] = useState(account.active);
  const [nameError, setNameError] = useState('');
  const [formError, setFormError] = useState('');

  const handleClose = () => {
    if (!isSaving) onClose();
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (nameError) setNameError('');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    const trimmedName = name.trim();
    if (!trimmedName) {
      setNameError(text.accountsNameRequired);
      return;
    }
    setNameError('');

    try {
      await onSave({
        availabilityAccountId: account.availabilityAccountId,
        accountName: trimmedName,
        active: isActive,
      });
      onClose();
    } catch (error) {
      setFormError(
        error instanceof Error && error.message && error.message !== 'AUTH_REQUIRED'
          ? error.message
          : text.accountsUpdateError
      );
    }
  };

  return (
    <Modal isOpen onClose={handleClose} size="md" closeOnEsc={!isSaving}>
      <Modal.Header
        title={text.accountsEditTitle}
        subtitle={text.accountsEditSubtitle}
        icon={<Landmark className="h-5 w-5" />}
        onClose={handleClose}
      />
      <Modal.Body>
        <form
          id="availability-account-edit-form"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4"
        >
          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-[11px] text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div className="space-y-1 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                {text.accountsBalance}
              </p>
              <Badge variant="neutral" size="xs">
                {typeLabel}
              </Badge>
            </div>
            <p
              className={`font-mono text-sm font-bold tabular-nums ${
                negativeAmountClass(account.balance ?? 0) ||
                'text-slate-900 dark:text-slate-100'
              }`}
            >
              {balanceText}
            </p>
          </div>

          <FormField
            label={text.accountsNameLabel}
            htmlFor="availability-account-name"
            required
            error={nameError}
          >
            <Input
              id="availability-account-name"
              required
              value={name}
              onChange={(event) => handleNameChange(event.target.value)}
              placeholder={text.accountsNamePlaceholder}
              hasError={Boolean(nameError)}
              disabled={isSaving}
            />
          </FormField>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40">
            <Switch
              id="availability-account-active"
              checked={isActive}
              onChange={setIsActive}
              label={isActive ? text.accountsActive : text.accountsInactive}
              disabled={isSaving}
            />
          </div>
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline" size="md" onClick={handleClose} disabled={isSaving}>
          {t.common.cancel}
        </Button>
        <Button
          variant="primary"
          size="md"
          type="submit"
          form="availability-account-edit-form"
          isLoading={isSaving}
        >
          {t.common.save}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
