import React, { useState } from 'react';
import {
  AlertTriangle,
  Banknote,
  CheckCircle2,
  Info,
  Landmark,
  Wallet,
  WalletCards,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { formatCurrency } from '../../lib/formatters';
import { ApiRecurringPaymentCompetence } from '../../services/recurringPaymentApiService';
import {
  ManualAvailabilityAccount,
  useRegisterRecurringPaymentManuallyMutation,
} from '../../hooks/useRecurringPaymentApiQueries';
import { VoucherUpload } from '../common/VoucherUpload';
import { Button, FormField, Input, Modal, MoneyInput } from '../ui';
import { competenceHeadingLabel } from './recurringPaymentMonth';
import { RecurringPaymentContextSummary } from './RecurringPaymentContextSummary';
import { getRecurringPaymentErrorDetails } from './recurringPaymentUtils';

interface RecurringPaymentManualRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ApiRecurringPaymentCompetence;
  accounts: ManualAvailabilityAccount[];
  initialAccountId?: string;
  initialStep?: 'account' | 'form';
  currencySymbol: string;
  onSaved: (message: string, processing: boolean) => void;
}

const FORM_ID = 'recurring-manual-registration-form';

type ManualStep = 'account' | 'form';

type ManualErrors = {
  paymentDate?: string;
  availabilityAccountId?: string;
  amount?: string;
  voucher?: string;
};

function todayLocalDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const RecurringPaymentManualRegistrationModal: React.FC<
  RecurringPaymentManualRegistrationModalProps
> = ({
  isOpen,
  onClose,
  item,
  accounts,
  initialAccountId,
  initialStep = 'account',
  currencySymbol,
  onSaved,
}) => {
  const { t, currentLang } = useTranslation();
  const tr = t.recurringPayments;
  const manual = tr.manual;
  const tf = tr.form;

  const [step, setStep] = useState<ManualStep>(initialStep);
  const [paymentDate, setPaymentDate] = useState(todayLocalDate);
  const [accountId, setAccountId] = useState(
    initialAccountId ??
      (accounts.length === 1 ? accounts[0].availabilityAccountId : '')
  );
  const [amountDisplay, setAmountDisplay] = useState('');
  const [amount, setAmount] = useState(0);
  const [voucher, setVoucher] = useState<File | null>(null);
  const [errors, setErrors] = useState<ManualErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const registerMutation = useRegisterRecurringPaymentManuallyMutation();
  const isSubmitting = registerMutation.isPending;
  const selectedAccount = accounts.find(
    (account) => account.availabilityAccountId === accountId
  );
  const requiresVoucher = selectedAccount?.requiresVoucher ?? false;
  const isVariable = item.type === 'VARIABLE';
  const today = todayLocalDate();

  const accountTypeLabel = (accountType: string): string => {
    if (accountType === 'BANK') return manual.accountTypeBank;
    if (accountType === 'WALLET') return manual.accountTypeWallet;
    if (accountType === 'CASH') return manual.accountTypeCash;
    return manual.accountTypeOther;
  };

  const AccountIcon: React.FC<{ accountType: string; className?: string }> = ({
    accountType,
    className,
  }) => {
    const Icon =
      accountType === 'BANK'
        ? Landmark
        : accountType === 'WALLET'
          ? Wallet
          : accountType === 'CASH'
            ? Banknote
            : WalletCards;
    return <Icon className={className} />;
  };

  const clearError = (field: keyof ManualErrors) => {
    setSubmitError(null);
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const handleAccountChange = (nextAccountId: string) => {
    setAccountId(nextAccountId);
    const nextAccount = accounts.find(
      (account) => account.availabilityAccountId === nextAccountId
    );
    if (!nextAccount?.requiresVoucher) setVoucher(null);
    clearError('availabilityAccountId');
    clearError('voucher');
  };

  const handleContinue = () => {
    if (!accountId) {
      setErrors((previous) => ({
        ...previous,
        availabilityAccountId: manual.validationAccount,
      }));
      return;
    }
    setErrors({});
    setSubmitError(null);
    setStep('form');
  };

  const handleBack = () => {
    if (isSubmitting) return;
    setErrors({});
    setSubmitError(null);
    setStep('account');
  };

  const validate = (): ManualErrors => {
    const next: ManualErrors = {};
    if (!paymentDate) next.paymentDate = manual.validationDate;
    if (!accountId) next.availabilityAccountId = manual.validationAccount;
    if (isVariable && (!amount || amount <= 0)) {
      next.amount = tf.validationAmount;
    }
    if (requiresVoucher && !voucher) {
      next.voucher = manual.validationVoucher;
    }
    return next;
  };

  const resolveError = (error: unknown): string => {
    const { status, code } = getRecurringPaymentErrorDetails(error);
    if (status === 403) return manual.errorForbidden;

    switch (code) {
      case 'RECURRING_PAYMENT_VOUCHER_REQUIRED':
        return manual.errorVoucher;
      case 'RECURRING_PAYMENT_AVAILABILITY_ACCOUNT_UNAVAILABLE':
      case 'RECURRING_PAYMENT_BANK_ACCOUNT_UNAVAILABLE':
        return manual.errorAccount;
      case 'RECURRING_PAYMENT_AMOUNT_REQUIRED':
      case 'RECURRING_PAYMENT_AMOUNT_FORBIDDEN':
        return manual.errorAmount;
      case 'RECURRING_PAYMENT_IN_PROGRESS':
        return manual.errorInProgress;
      case 'RECURRING_PAYMENT_NOT_FOUND':
        return manual.errorGeneric;
      default: {
        const message = error instanceof Error ? error.message : '';
        if (message.toLowerCase().includes('manual flow')) {
          return manual.errorBankNotManual;
        }
        return message || manual.errorGeneric;
      }
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);

    try {
      const response = await registerMutation.mutateAsync({
        recurringPaymentId: item.recurringPaymentId,
        payload: {
          competence: item.competence,
          ...(isVariable ? { amount } : {}),
          paymentDate,
          availabilityAccountId: accountId,
        },
        file: requiresVoucher ? voucher : null,
      });

      if (response.status === 'ALREADY_REGISTERED') {
        onSaved(manual.alreadyRegistered, false);
      } else {
        onSaved(manual.processing, true);
      }
      onClose();
    } catch (error) {
      setSubmitError(resolveError(error));
    }
  };

  const headerTitle =
    step === 'account' ? manual.accountStepTitle : manual.title;
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="3xl">
      <Modal.Header
        title={headerTitle}
        subtitle={`${item.name} · ${competenceHeadingLabel(item.competence, currentLang)}`}
        onClose={onClose}
      />

      <Modal.Body>
        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-5">
          <RecurringPaymentContextSummary
            item={item}
            currencySymbol={currencySymbol}
            locale={currentLang}
            accountName={
              step === 'form' ? selectedAccount?.accountName : undefined
            }
            paymentMethod={step === 'form' ? tr.monthMethodManual : undefined}
          />
          <div className="min-w-0 space-y-4">
        {step === 'account' ? (
          <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {manual.accountStepInstruction}
            </p>

            {accounts.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
                  <WalletCards className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {manual.noAccountsTitle}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                  {manual.noAccountsDescription}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {accounts.map((account) => {
                  const selected =
                    account.availabilityAccountId === accountId;
                  return (
                    <div
                      key={account.availabilityAccountId}
                      role="button"
                      tabIndex={0}
                      aria-pressed={selected}
                      onClick={() =>
                        handleAccountChange(account.availabilityAccountId)
                      }
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          handleAccountChange(account.availabilityAccountId);
                        }
                      }}
                      className={`p-4 rounded-2xl border text-left cursor-pointer transition-all focus:outline-none ${
                        selected
                          ? 'border-blue-500 bg-blue-50/60 dark:bg-blue-950/30'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 dark:hover:border-blue-500'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            selected
                              ? 'bg-blue-600 text-white'
                              : 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                          }`}
                        >
                          <AccountIcon
                            accountType={account.accountType}
                            className="w-5 h-5"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                            {account.accountName}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {accountTypeLabel(account.accountType)}
                          </p>
                        </div>
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 ${
                            selected
                              ? 'text-blue-600 dark:text-blue-400'
                              : 'text-transparent'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {errors.availabilityAccountId && (
              <p className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                {errors.availabilityAccountId}
              </p>
            )}
          </div>
        ) : (
          <form id={FORM_ID} onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {manual.subtitle}
            </p>

            {submitError && (
              <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 flex items-start gap-2.5 text-xs text-rose-800 dark:text-rose-200">
                <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            {selectedAccount && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {manual.accountLabel}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <AccountIcon
                      accountType={selectedAccount.accountType}
                      className="w-4 h-4"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {selectedAccount.accountName}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {accountTypeLabel(selectedAccount.accountType)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                {manual.paymentDetails}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label={tf.amountLabel}
                  required={isVariable}
                  error={errors.amount}
                  htmlFor={isVariable ? 'recurring-manual-amount' : undefined}
                >
                  {isVariable ? (
                    <MoneyInput
                      id="recurring-manual-amount"
                      value={amountDisplay}
                      currencySymbol={currencySymbol}
                      onChange={(formatted, numeric) => {
                        setAmountDisplay(formatted);
                        setAmount(numeric);
                        clearError('amount');
                      }}
                    />
                  ) : (
                    <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      <span className="text-sm font-black font-mono text-slate-900 dark:text-white">
                        {formatCurrency(
                          item.amount ?? 0,
                          currencySymbol,
                          currentLang
                        )}
                      </span>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {manual.fixedAmountNote}
                      </p>
                    </div>
                  )}
                </FormField>

                <FormField
                  label={manual.paymentDateLabel}
                  required
                  error={errors.paymentDate}
                  htmlFor="recurring-manual-date"
                >
                  <Input
                    id="recurring-manual-date"
                    type="date"
                    value={paymentDate}
                    max={today}
                    hasError={Boolean(errors.paymentDate)}
                    onChange={(event) => {
                      setPaymentDate(event.target.value);
                      clearError('paymentDate');
                    }}
                  />
                </FormField>
              </div>

              {requiresVoucher && (
                <VoucherUpload
                  file={voucher}
                  onSelect={(file) => {
                    setVoucher(file);
                    clearError('voucher');
                  }}
                  onRemove={() => setVoucher(null)}
                  required
                  error={errors.voucher}
                  title={manual.voucherLabel}
                  helper={manual.voucherHint}
                />
              )}
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/60 text-[11px] text-blue-800 dark:text-blue-200 leading-relaxed">
              <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <span>{manual.noMethodNote}</span>
            </div>
          </form>
        )}
          </div>
        </div>
      </Modal.Body>

      <Modal.Footer>
        {step === 'account' ? (
          <>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={onClose}
            >
              {t.common.cancel}
            </Button>
            <Button
              type="button"
              variant="primary"
              size="md"
              disabled={!accountId}
              onClick={handleContinue}
            >
              {manual.continueAction}
            </Button>
          </>
        ) : (
          <>
            <Button
              type="button"
              variant="outline"
              size="md"
              disabled={isSubmitting}
              onClick={handleBack}
            >
              {manual.backAction}
            </Button>
            <Button
              type="submit"
              form={FORM_ID}
              variant="primary"
              size="md"
              isLoading={isSubmitting}
              disabled={isSubmitting}
            >
              {isSubmitting ? manual.submitting : manual.submit}
            </Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
};
