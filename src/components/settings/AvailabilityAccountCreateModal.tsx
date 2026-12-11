import React, { useState } from 'react';
import { AlertTriangle, Landmark } from 'lucide-react';
import {
  CurrencyFormatter,
  CurrencyType,
  getCurrencyTypeApiValue,
  isFiatCurrency,
  resolveCurrencySymbol,
} from '../../lib/formatters';
import type { CreateTreasuryAccountInput } from '../../hooks/useFinancialRecordsApiQueries';
import type { BankAccountKind } from '../../services/bankApiService';
import { useTranslation } from '../../i18n/useTranslation';
import { BankLogo } from './BankLogo';
import { useBrazilianBanksQuery } from '../../hooks/useBankApiQueries';
import { BRAZILIAN_BANKS } from '../../lib/brazilianBanks';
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
  onSave: (input: CreateTreasuryAccountInput) => Promise<unknown>;
}

interface BankFieldErrors {
  selection?: string;
  name?: string;
  code?: string;
  tag?: string;
  agency?: string;
  account?: string;
  digit?: string;
}

export const AvailabilityAccountCreateModal: React.FC<
  AvailabilityAccountCreateModalProps
> = ({ defaultSymbol, isSaving, onClose, onSave }) => {
  const { t } = useTranslation();
  const text = t.financialConfiguration;

  const currencyOptions = [
    { value: CurrencyType.REAL, label: text.currencyReal },
    { value: CurrencyType.BOLIVAR, label: text.currencyBolivar },
    { value: CurrencyType.DOLLAR, label: text.currencyDollar },
    { value: CurrencyType.SONIC, label: text.currencySonic },
    { value: CurrencyType.BITCOIN, label: text.currencyBitcoin },
    { value: CurrencyType.USDT, label: text.currencyTether },
    { value: CurrencyType.ORO, label: text.currencyGrams },
  ];

  const bankTypeOptions: { value: BankAccountKind; label: string }[] = [
    { value: 'CURRENT', label: text.accountsBankTypeCurrent },
    { value: 'SAVINGS', label: text.accountsBankTypeSavings },
    { value: 'PAYMENT', label: text.accountsBankTypePayment },
    { value: 'SALARY', label: text.accountsBankTypeSalary },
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
  const [isActive, setIsActive] = useState(true);
  const [nameError, setNameError] = useState('');
  const [typeError, setTypeError] = useState('');
  const [formError, setFormError] = useState('');

  const [bankSelection, setBankSelection] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankCode, setBankCode] = useState('');
  const [bankTag, setBankTag] = useState('');
  const [bankAgency, setBankAgency] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [bankDigit, setBankDigit] = useState('');
  const [bankAccountType, setBankAccountType] =
    useState<BankAccountKind>('CURRENT');
  const [bankErrors, setBankErrors] = useState<BankFieldErrors>({});

  const banksQuery = useBrazilianBanksQuery();
  const banks = banksQuery.data ?? BRAZILIAN_BANKS;
  const currencySymbol = getCurrencyTypeApiValue(currency);

  const bankOptions = [
    { value: '', label: text.accountsBankSelectionPlaceholder },
    ...banks.map((bank) => ({
      value: bank.code,
      label: `${bank.code} — ${bank.name}`,
      icon: (
        <BankLogo url={bank.logoUrl} name={bank.name} code={bank.code} />
      ),
    })),
    {
      value: 'OTHER',
      label: text.accountsBankOther,
      icon: <BankLogo name={text.accountsBankOther} />,
    },
  ];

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

  const clearBankError = (field: keyof BankFieldErrors) => {
    setBankErrors((previous) => {
      if (!previous[field]) return previous;
      return { ...previous, [field]: undefined };
    });
    if (formError) setFormError('');
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (nameError) setNameError('');
  };

  const handleTypeChange = (value: string) => {
    setAccountType(value);
    if (typeError) setTypeError('');
    if (value !== 'BANK') {
      setBankErrors({});
    }
  };

  const handleBankSelectionChange = (value: string) => {
    setBankSelection(value);
    clearBankError('selection');
    clearBankError('name');
    clearBankError('code');

    if (value === 'OTHER') {
      setBankName('');
      setBankCode('');
      return;
    }

    const bank = banks.find((candidate) => candidate.code === value);
    if (bank) {
      setBankName(bank.name);
      setBankCode(bank.code);
    }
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

    const nextBankErrors: BankFieldErrors = {};
    if (accountType === 'BANK') {
      if (!bankSelection) {
        nextBankErrors.selection = text.accountsBankSelectionRequired;
      } else if (bankSelection === 'OTHER') {
        if (!bankName.trim()) {
          nextBankErrors.name = text.accountsBankNameRequired;
        }
        if (!bankCode.trim()) {
          nextBankErrors.code = text.accountsBankCodeRequired;
        }
      }

      if (!bankTag.trim()) {
        nextBankErrors.tag = text.accountsBankTagRequired;
      }
      if (!bankAgency.trim()) {
        nextBankErrors.agency = text.accountsBankAgencyRequired;
      }
      if (!bankAccount.trim()) {
        nextBankErrors.account = text.accountsBankNumberRequired;
      }
      if (!bankDigit.trim()) {
        nextBankErrors.digit = text.accountsBankDigitRequired;
      }
    }

    setNameError(nextNameError);
    setTypeError(nextTypeError);
    setBankErrors(nextBankErrors);

    if (
      nextNameError ||
      nextTypeError ||
      Object.keys(nextBankErrors).length > 0
    ) {
      return;
    }

    try {
      await onSave({
        account: {
          accountName: trimmedName,
          active: isActive,
          accountType:
            accountType as CreateTreasuryAccountInput['account']['accountType'],
          symbol: currencySymbol,
          balance: balanceValue,
        },
        bank:
          accountType === 'BANK'
            ? {
                name:
                  banks.find((bank) => bank.code === bankSelection)?.name ??
                  bankName.trim(),
                tag: bankTag.trim(),
                codeBank:
                  banks.find((bank) => bank.code === bankSelection)?.code ??
                  bankCode.trim(),
                agency: bankAgency.trim(),
                account: bankAccount.trim(),
                accountDigit: bankDigit.trim(),
                accountType: bankAccountType,
              }
            : undefined,
      });
      onClose();
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      setFormError(
        message === 'BANK_ID_MISSING'
          ? text.accountsBankIdMissing
          : message && message !== 'AUTH_REQUIRED'
            ? message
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
              <p>{formError}</p>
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
            <div className="space-y-3 rounded-2xl border border-purple-100 bg-purple-50/40 p-4 dark:border-purple-900/50 dark:bg-purple-950/20">
              <div>
                <p className="text-xs font-black text-[#462371] dark:text-purple-200">
                  {text.accountsBankSectionTitle}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-purple-900/70 dark:text-purple-200/70">
                  {text.accountsBankSectionHint}
                </p>
              </div>

              <FormField
                label={text.accountsBankSelectionLabel}
                htmlFor="availability-account-bank-select"
                required
                error={bankErrors.selection}
              >
                <SearchableSelect
                  id="availability-account-bank-select"
                  ariaLabel={text.accountsBankSelectionLabel}
                  value={bankSelection}
                  onChange={(value) => handleBankSelectionChange(value)}
                  options={bankOptions}
                  placeholder={text.accountsBankSelectionPlaceholder}
                  searchable
                  clearable={false}
                  hasError={Boolean(bankErrors.selection)}
                  disabled={isSaving}
                />
              </FormField>

              {bankSelection === 'OTHER' && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <FormField
                    label={text.accountsBankNameLabel}
                    htmlFor="availability-account-bank-name"
                    required
                    error={bankErrors.name}
                  >
                    <Input
                      id="availability-account-bank-name"
                      required
                      value={bankName}
                      onChange={(event) => {
                        setBankName(event.target.value);
                        clearBankError('name');
                      }}
                      placeholder={text.accountsBankNamePlaceholder}
                      hasError={Boolean(bankErrors.name)}
                      disabled={isSaving}
                    />
                  </FormField>

                  <FormField
                    label={text.accountsBankCodeLabel}
                    htmlFor="availability-account-bank-code"
                    required
                    error={bankErrors.code}
                  >
                    <Input
                      id="availability-account-bank-code"
                      required
                      value={bankCode}
                      onChange={(event) => {
                        setBankCode(event.target.value);
                        clearBankError('code');
                      }}
                      placeholder={text.accountsBankCodePlaceholder}
                      hasError={Boolean(bankErrors.code)}
                      disabled={isSaving}
                    />
                  </FormField>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormField
                  label={text.accountsBankTagLabel}
                  htmlFor="availability-account-bank-tag"
                  required
                  error={bankErrors.tag}
                >
                  <Input
                    id="availability-account-bank-tag"
                    required
                    value={bankTag}
                    onChange={(event) => {
                      setBankTag(event.target.value);
                      clearBankError('tag');
                    }}
                    placeholder={text.accountsBankTagPlaceholder}
                    hasError={Boolean(bankErrors.tag)}
                    disabled={isSaving}
                  />
                </FormField>

                <FormField
                  label={text.accountsBankTypeLabel}
                  htmlFor="availability-account-bank-type"
                >
                  <Select
                    id="availability-account-bank-type"
                    value={bankAccountType}
                    onChange={(event) =>
                      setBankAccountType(event.target.value as BankAccountKind)
                    }
                    options={bankTypeOptions}
                    disabled={isSaving}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <FormField
                  label={text.accountsBankAgencyLabel}
                  htmlFor="availability-account-bank-agency"
                  required
                  error={bankErrors.agency}
                >
                  <Input
                    id="availability-account-bank-agency"
                    required
                    value={bankAgency}
                    onChange={(event) => {
                      setBankAgency(event.target.value);
                      clearBankError('agency');
                    }}
                    placeholder={text.accountsBankAgencyPlaceholder}
                    hasError={Boolean(bankErrors.agency)}
                    disabled={isSaving}
                  />
                </FormField>

                <FormField
                  label={text.accountsBankNumberLabel}
                  htmlFor="availability-account-bank-number"
                  required
                  error={bankErrors.account}
                >
                  <Input
                    id="availability-account-bank-number"
                    required
                    value={bankAccount}
                    onChange={(event) => {
                      setBankAccount(event.target.value);
                      clearBankError('account');
                    }}
                    placeholder={text.accountsBankNumberPlaceholder}
                    hasError={Boolean(bankErrors.account)}
                    disabled={isSaving}
                  />
                </FormField>

                <FormField
                  label={text.accountsBankDigitLabel}
                  htmlFor="availability-account-bank-digit"
                  required
                  error={bankErrors.digit}
                >
                  <Input
                    id="availability-account-bank-digit"
                    required
                    value={bankDigit}
                    onChange={(event) => {
                      setBankDigit(event.target.value);
                      clearBankError('digit');
                    }}
                    placeholder={text.accountsBankDigitPlaceholder}
                    hasError={Boolean(bankErrors.digit)}
                    maxLength={2}
                    disabled={isSaving}
                  />
                </FormField>
              </div>
            </div>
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
