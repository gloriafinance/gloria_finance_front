import React, { useState } from 'react';
import { AlertTriangle, Landmark } from 'lucide-react';
import {
  CurrencyFormatter,
  CurrencyType,
  getCurrencyTypeApiValue,
  isFiatCurrency,
  resolveCurrencySymbol,
} from '../../lib/formatters';
import type { CreateAvailabilityAccountInput } from '../../hooks/useFinancialRecordsApiQueries';
import { useTranslation } from '../../i18n/useTranslation';
import { useBankAccountsQuery } from '../../hooks/useRecurringPaymentApiQueries';
import {
  Button,
  FormField,
  Input,
  Modal,
  MoneyInput,
  SearchableSelect,
  Select,
  Switch,
} from '../ui';

interface AvailabilityAccountCreateModalProps {
  defaultSymbol: string;
  isSaving: boolean;
  onClose: () => void;
  onSave: (input: CreateAvailabilityAccountInput) => Promise<unknown>;
}

export const AvailabilityAccountCreateModal: React.FC<
  AvailabilityAccountCreateModalProps
> = ({ defaultSymbol, isSaving, onClose, onSave }) => {
  const { t } = useTranslation();
  const text = t.financialConfiguration;
  const banksQuery = useBankAccountsQuery();

  const currencyOptions = [
    { value: CurrencyType.REAL, label: text.currencyReal },
    { value: CurrencyType.BOLIVAR, label: text.currencyBolivar },
    { value: CurrencyType.DOLLAR, label: text.currencyDollar },
    { value: CurrencyType.SONIC, label: text.currencySonic },
    { value: CurrencyType.BITCOIN, label: text.currencyBitcoin },
    { value: CurrencyType.USDT, label: text.currencyTether },
    { value: CurrencyType.ORO, label: text.currencyGrams },
  ];

  const resolvedDefault = resolveCurrencySymbol(defaultSymbol);
  const initialCurrency =
    currencyOptions.find(
      (option) => getCurrencyTypeApiValue(option.value) === resolvedDefault
    )?.value ?? CurrencyType.REAL;

  const [name, setName] = useState('');
  const [currency, setCurrency] = useState<CurrencyType>(initialCurrency);
  const [balanceText, setBalanceText] = useState('');
  const [balanceValue, setBalanceValue] = useState(0);
  const [accountType, setAccountType] = useState('');
  const [bankId, setBankId] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [nameError, setNameError] = useState('');
  const [typeError, setTypeError] = useState('');
  const [bankError, setBankError] = useState('');
  const [formError, setFormError] = useState('');

  const currencySymbol = getCurrencyTypeApiValue(currency);
  const activeBanks = (banksQuery.data ?? []).filter(
    (bank) => bank.active && Boolean(bank.bankId)
  );
  const selectedBankId =
    bankId ||
    (activeBanks.length === 1 ? String(activeBanks[0].bankId) : '');

  const typeOptions = [
    { value: '', label: text.accountsTypePlaceholder },
    { value: 'BANK', label: text.accountsBank },
    { value: 'CASH', label: text.accountsCash },
    { value: 'WALLET', label: text.accountsWallet },
    { value: 'INVESTMENT', label: text.accountsInvestment },
  ];

  const handleClose = () => {
    if (!isSaving) onClose();
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (nameError) setNameError('');
  };

  const handleTypeChange = (value: string) => {
    setAccountType(value);
    if (typeError) setTypeError('');
    if (value !== 'BANK') {
      setBankId('');
      if (bankError) setBankError('');
    }
  };

  const handleBankChange = (value: string) => {
    setBankId(value);
    if (bankError) setBankError('');
  };

  /**
   * Minor-unit digits for an amount, according to the destination precision
   * (fiat 2, gold 3, crypto 8). Keeps the numeric amount intact when the
   * currency changes instead of reinterpreting the previous digit string.
   */
  const toInputDigits = (amount: number, symbol: string) => {
    const factor = isFiatCurrency(symbol) ? 100 : symbol === 'g' ? 1000 : 100000000;
    return Math.round(amount * factor).toString();
  };

  const handleCurrencyChange = (nextCurrency: CurrencyType) => {
    setCurrency(nextCurrency);
    if (!balanceText) return;

    const nextSymbol = getCurrencyTypeApiValue(nextCurrency);
    const reformatted = CurrencyFormatter.formatInput(
      toInputDigits(balanceValue, nextSymbol),
      nextSymbol
    );
    setBalanceText(reformatted);
    setBalanceValue(CurrencyFormatter.cleanCurrency(reformatted, nextSymbol));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    const trimmedName = name.trim();
    const nextNameError = trimmedName ? '' : text.accountsNameRequired;
    const nextTypeError = accountType ? '' : text.accountsTypeRequired;
    const nextBankError =
      accountType === 'BANK' && !selectedBankId
        ? text.accountsBankAccountRequired
        : '';
    setNameError(nextNameError);
    setTypeError(nextTypeError);
    setBankError(nextBankError);
    if (nextNameError || nextTypeError || nextBankError) return;

    try {
      await onSave({
        accountName: trimmedName,
        active: isActive,
        accountType:
          accountType as CreateAvailabilityAccountInput['accountType'],
        symbol: currencySymbol,
        balance: balanceValue,
        source: accountType === 'BANK' ? selectedBankId : undefined,
      });
      onClose();
    } catch (error) {
      setFormError(
        error instanceof Error && error.message && error.message !== 'AUTH_REQUIRED'
          ? error.message
          : text.accountsCreateError
      );
    }
  };

  return (
    <Modal isOpen onClose={handleClose} size="lg" closeOnEsc={!isSaving}>
      <Modal.Header
        title={text.accountsCreateTitle}
        subtitle={text.accountsCreateSubtitle}
        icon={<Landmark className="h-5 w-5" />}
        onClose={handleClose}
      />
      <Modal.Body>
        <form
          id="availability-account-create-form"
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

          <FormField
            label={text.accountsNameLabel}
            htmlFor="availability-account-create-name"
            required
            error={nameError}
          >
            <Input
              id="availability-account-create-name"
              required
              value={name}
              onChange={(event) => handleNameChange(event.target.value)}
              placeholder={text.accountsNamePlaceholder}
              hasError={Boolean(nameError)}
              disabled={isSaving}
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              label={text.accountsCurrencyLabel}
              htmlFor="availability-account-create-currency"
              required
            >
              <Select
                id="availability-account-create-currency"
                value={currency}
                onChange={(event) =>
                  handleCurrencyChange(event.target.value as CurrencyType)
                }
                options={currencyOptions}
                disabled={isSaving}
              />
            </FormField>

            <FormField
              label={text.accountsBalanceField}
              htmlFor="availability-account-create-balance"
            >
              <MoneyInput
                id="availability-account-create-balance"
                value={balanceText}
                onChange={(formatted, numeric) => {
                  setBalanceText(formatted);
                  setBalanceValue(numeric);
                }}
                currencySymbol={currencySymbol}
                disabled={isSaving}
              />
            </FormField>
          </div>

          <FormField
            label={text.accountsTypeLabel}
            htmlFor="availability-account-create-type"
            required
            error={typeError}
          >
            <SearchableSelect
              id="availability-account-create-type"
              ariaLabel={text.accountsTypeLabel}
              value={accountType}
              onChange={(value) => handleTypeChange(value)}
              options={typeOptions.filter((option) => option.value)}
              placeholder={text.accountsTypePlaceholder}
              searchable={false}
              clearable={false}
              hasError={Boolean(typeError)}
              disabled={isSaving}
            />
          </FormField>

          {accountType === 'BANK' && (
            <FormField
              label={text.accountsBankAccountLabel}
              htmlFor="availability-account-create-bank"
              required
              error={bankError}
              hint={
                banksQuery.isLoading
                  ? t.common.loading
                  : activeBanks.length === 0
                    ? text.accountsBankAccountEmpty
                    : undefined
              }
            >
              <Select
                id="availability-account-create-bank"
                value={selectedBankId}
                onChange={(event) => handleBankChange(event.target.value)}
                options={[
                  {
                    value: '',
                    label: text.accountsBankAccountPlaceholder,
                  },
                  ...activeBanks.map((bank) => ({
                    value: String(bank.bankId),
                    label: bank.name,
                  })),
                ]}
                disabled={isSaving || banksQuery.isLoading}
                hasError={Boolean(bankError)}
              />
            </FormField>
          )}

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40">
            <Switch
              id="availability-account-create-active"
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
          form="availability-account-create-form"
          isLoading={isSaving}
        >
          {text.accountsCreateAction}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
