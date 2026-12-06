import React, { useState } from 'react';
import {
  AlertTriangle,
  Barcode,
  CheckCircle2,
  ClipboardPaste,
  Clock,
  HelpCircle,
  PauseCircle,
  QrCode,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { formatCurrency, formatDateDDMMYYYY } from '../../lib/formatters';
import {
  ApiRecurringPaymentCompetence,
  PayRecurringPaymentPayload,
  RecurringPaymentApiError,
  RecurringPaymentBillSimulation,
  RecurringPaymentBillSimulationInput,
  RecurringPaymentPayResult,
} from '../../services/recurringPaymentApiService';
import {
  AsaasAvailabilityAccount,
  useDecodePixQrMutation,
  usePayPixQrMutation,
  usePayRecurringPaymentMutation,
  useReconcileBillMutation,
  useReconcilePixQrMutation,
  useSimulateBillMutation,
} from '../../hooks/useRecurringPaymentApiQueries';
import {
  Badge,
  Button,
  FormField,
  Input,
  Modal,
  MoneyInput,
  Select,
  Textarea,
} from '../ui';
import { BarcodeScanner } from './BarcodeScanner';
import { PaymentChoiceCard } from './PaymentChoiceCard';
import { RecurringPaymentContextSummary } from './RecurringPaymentContextSummary';
import {
  competenceHeadingLabel,
  competenceLabel,
  dueDateLabel,
} from './recurringPaymentMonth';
import {
  methodLabel,
  payOutcomeMeta,
} from './recurringPaymentStatus';
import { getRecurringPaymentErrorDetails } from './recurringPaymentUtils';

type ExecutionStep =
  | 'account'
  | 'method'
  | 'pixQrEntry'
  | 'pixQrCamera'
  | 'pixQrPaste'
  | 'pixConfirmation'
  | 'boletoEntry'
  | 'boletoCamera'
  | 'boletoLine'
  | 'boletoConfirmation'
  | 'result';

type ExecutionMethod = 'PIX' | 'PIX_QR' | 'BILL';

interface RecurringPaymentExecutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ApiRecurringPaymentCompetence;
  accounts: AsaasAvailabilityAccount[];
  initialAccountId?: string;
  onBackToOptions?: () => void;
  currencySymbol: string;
  locale: string;
}

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <div className="space-y-1 min-w-0">
    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
      {label}
    </span>
    <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 break-words">
      {children}
    </div>
  </div>
);

const ErrorNotice: React.FC<{ message: string }> = ({ message }) => (
  <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 flex items-start gap-2.5 text-xs text-rose-800 dark:text-rose-200">
    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
    <span>{message}</span>
  </div>
);

export const RecurringPaymentExecutionModal: React.FC<
  RecurringPaymentExecutionModalProps
> = ({
  isOpen,
  onClose,
  item,
  accounts,
  initialAccountId,
  onBackToOptions,
  currencySymbol,
  locale,
}) => {
  const { t, currentLang } = useTranslation();
  const tr = t.recurringPayments;
  const ex = tr.execution;
  const tf = tr.form;

  const isFixed = item.type === 'FIXED';
  const hasPixDestination = Boolean(item.pixDestination);

  const [step, setStep] = useState<ExecutionStep>(() => {
    if (!initialAccountId) return 'account';
    return hasPixDestination ? 'pixConfirmation' : 'method';
  });
  const [accountId, setAccountId] = useState(
    initialAccountId ??
      (accounts.length === 1 ? accounts[0].availabilityAccountId : '')
  );
  const [method, setMethod] = useState<ExecutionMethod>(
    hasPixDestination ? 'PIX' : 'PIX_QR'
  );
  const [amountDisplay, setAmountDisplay] = useState('');
  const [amount, setAmount] = useState(0);
  const [pixPayload, setPixPayload] = useState('');
  const [pixAmountCents, setPixAmountCents] = useState<number | null>(null);
  const [billLine, setBillLine] = useState('');
  const [simulation, setSimulation] =
    useState<RecurringPaymentBillSimulation | null>(null);
  const [result, setResult] = useState<RecurringPaymentPayResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cameraKey, setCameraKey] = useState(0);

  const payMutation = usePayRecurringPaymentMutation();
  const payPixQrMutation = usePayPixQrMutation();
  const decodeMutation = useDecodePixQrMutation();
  const simulateMutation = useSimulateBillMutation();
  const reconcilePixQrMutation = useReconcilePixQrMutation();
  const reconcileBillMutation = useReconcileBillMutation();

  const isPaying = payMutation.isPending || payPixQrMutation.isPending;
  const isBusy =
    isPaying ||
    decodeMutation.isPending ||
    simulateMutation.isPending ||
    reconcilePixQrMutation.isPending ||
    reconcileBillMutation.isPending;
  const isReconciling =
    reconcilePixQrMutation.isPending || reconcileBillMutation.isPending;

  const accountName =
    accounts.find((account) => account.availabilityAccountId === accountId)
      ?.accountName || '—';
  const competenceText = competenceLabel(item.competence, currentLang);
  const competenceHeading = competenceHeadingLabel(
    item.competence,
    currentLang
  );
  const pixConfiguredAmount = isFixed ? item.amount ?? 0 : amount;
  const pixQrAmount =
    pixAmountCents !== null ? pixAmountCents / 100 : undefined;
  const billSlip = simulation?.bankSlip;
  const billValue = billSlip?.valueInCents;
  const billValueDifference =
    isFixed &&
    item.amount !== undefined &&
    billValue !== undefined &&
    Math.round(item.amount * 100) !== billValue;
  const dueDate = dueDateLabel(item.competence, item.dayOfMonth);

  const money = (value: number | undefined) =>
    value === undefined
      ? '—'
      : formatCurrency(value, currencySymbol, locale);

  const date = (value?: string) =>
    value ? formatDateDDMMYYYY(value) : '—';

  const mapPayError = (payError: unknown): string => {
    const { status, code } = getRecurringPaymentErrorDetails(payError);
    if (status === 403) return tf.errorForbidden;
    if (code === 'RECURRING_PAYMENT_IN_PROGRESS') return tf.errorInProgress;
    if (code === 'RECURRING_PAYMENT_BANK_ACCOUNT_UNAVAILABLE') {
      return ex.errorBankUnavailable;
    }
    if (code === 'RECURRING_PAYMENT_AVAILABILITY_ACCOUNT_UNAVAILABLE') {
      return ex.errorAccountUnavailable;
    }
    if (
      code === 'RECURRING_PAYMENT_PAY_PAYLOAD_INVALID' ||
      code === 'RECURRING_PAYMENT_INVALID' ||
      code === 'RECURRING_PAYMENT_AMOUNT_REQUIRED' ||
      code === 'RECURRING_PAYMENT_AMOUNT_FORBIDDEN'
    ) {
      return ex.errorPayload;
    }
    if (code && code.toUpperCase().includes('MONTH')) {
      return ex.errorClosedMonth;
    }
    return payError instanceof Error && payError.message
      ? payError.message
      : ex.errorGeneric;
  };

  const mapDecodeError = (decodeError: unknown): string => {
    const status = (decodeError as RecurringPaymentApiError)?.status;
    if (status === 400 || status === 422) return ex.pixDecodeInvalid;
    if (status === undefined || status >= 500) return ex.pixDecodeUnavailable;
    return ex.pixDecodeGeneric;
  };

  const mapSimulationError = (simulationError: unknown): string => {
    const status = (simulationError as RecurringPaymentApiError)?.status;
    if (status === 400 || status === 422) return ex.billInvalid;
    if (status === undefined || status >= 500) return ex.billUnavailable;
    return ex.billGeneric;
  };

  const goBack = () => {
    setError(null);
    switch (step) {
      case 'method':
        if (initialAccountId && onBackToOptions) {
          onBackToOptions();
          return;
        }
        setStep('account');
        break;
      case 'pixQrEntry':
        setStep('method');
        break;
      case 'pixQrCamera':
      case 'pixQrPaste':
        setStep('pixQrEntry');
        break;
      case 'pixConfirmation':
        if (method === 'PIX') {
          if (initialAccountId && onBackToOptions) {
            onBackToOptions();
            return;
          }
          setStep('account');
          return;
        }
        setStep('pixQrEntry');
        break;
      case 'boletoEntry':
        setStep('method');
        break;
      case 'boletoCamera':
      case 'boletoLine':
        setStep('boletoEntry');
        break;
      case 'boletoConfirmation':
        setStep('boletoLine');
        break;
      default:
        break;
    }
  };

  const handleAccountContinue = () => {
    setError(null);
    if (!accountId) {
      setError(ex.accountRequired);
      return;
    }
    if (hasPixDestination) {
      setMethod('PIX');
      setStep('pixConfirmation');
      return;
    }
    setStep('method');
  };

  const chooseMethod = (nextMethod: ExecutionMethod) => {
    setError(null);
    setMethod(nextMethod);
    if (nextMethod === 'PIX') {
      setStep('pixConfirmation');
      return;
    }
    if (nextMethod === 'PIX_QR') {
      setStep('pixQrEntry');
      return;
    }
    setStep('boletoEntry');
  };

  const handlePixQrPayload = async (payload: string) => {
    if (!payload.trim()) {
      setError(ex.pixPayloadRequired);
      return;
    }

    setError(null);
    setPixPayload(payload);

    try {
      const decoded = await decodeMutation.mutateAsync({
        recurringPaymentId: item.recurringPaymentId,
        availabilityAccountId: accountId,
        payload,
      });
      if (
        !Number.isSafeInteger(decoded.amountInCents) ||
        decoded.amountInCents <= 0
      ) {
        setError(ex.pixDecodeInvalid);
        setStep((current) =>
          current === 'pixQrCamera' ? 'pixQrPaste' : current
        );
        return;
      }
      setPixAmountCents(decoded.amountInCents);
      setStep('pixConfirmation');
    } catch (decodeError) {
      setError(mapDecodeError(decodeError));
      setStep((current) =>
        current === 'pixQrCamera' ? 'pixQrPaste' : current
      );
    }
  };

  const handlePixConfirm = async () => {
    setError(null);
    if (method === 'PIX' && !isFixed && (!amount || amount <= 0)) {
      setError(tf.validationAmount);
      return;
    }
    try {
      const response =
        method === 'PIX'
          ? await payMutation.mutateAsync({
              recurringPaymentId: item.recurringPaymentId,
              payload: {
                competence: item.competence,
                availabilityAccountId: accountId,
                ...(isFixed ? {} : { amount }),
              },
            })
          : await payPixQrMutation.mutateAsync({
              recurringPaymentId: item.recurringPaymentId,
              payload: {
                competence: item.competence,
                availabilityAccountId: accountId,
                payment: { type: 'PIX_QR', payload: pixPayload },
              },
            });

      setResult(response);
      setStep('result');
    } catch (payError) {
      setError(mapPayError(payError));
    }
  };



  const runBillSimulation = async (input: RecurringPaymentBillSimulationInput) => {
    setError(null);
    try {
      const response = await simulateMutation.mutateAsync({
        recurringPaymentId: item.recurringPaymentId,
        input,
      });

      const slip = response.bankSlip;
      const usable =
        Boolean(slip?.identificationField) &&
        (item.type !== 'VARIABLE' ||
          (typeof slip?.valueInCents === 'number' && slip.valueInCents > 0));

      if (!usable) {
        setError(ex.billInvalid);
        setStep('boletoLine');
        return;
      }

      setSimulation(response);
      setStep('boletoConfirmation');
    } catch (simulationError) {
      setError(mapSimulationError(simulationError));
      setStep('boletoLine');
    }
  };

  const simulateTypedBill = () => {
    const digits = billLine.replace(/\D/g, '');
    if (!digits) {
      setError(ex.billLineRequired);
      return;
    }
    setBillLine(digits);
    void runBillSimulation(
      digits.length === 44
        ? { barCode: digits }
        : { identificationField: digits }
    );
  };

  const handleBoletoScan = (value: string) => {
    const digits = value.replace(/\D/g, '');
    setBillLine(digits);
    void runBillSimulation(
      digits.length === 44
        ? { barCode: digits }
        : { identificationField: digits }
    );
  };

  const handleBoletoConfirm = async () => {
    const identificationField = billSlip?.identificationField;
    if (!identificationField) {
      setError(ex.billInvalid);
      return;
    }
    if (
      item.type === 'VARIABLE' &&
      (!billSlip?.valueInCents || billSlip.valueInCents <= 0)
    ) {
      setError(ex.billInvalid);
      return;
    }

    setError(null);
    const payload: PayRecurringPaymentPayload = {
      competence: item.competence,
      availabilityAccountId: accountId,
      payment: { type: 'BILL', identificationField },
      ...(item.type === 'VARIABLE'
        ? { amount: (billSlip?.valueInCents ?? 0) / 100 }
        : {}),
    };

    try {
      const response = await payMutation.mutateAsync({
        recurringPaymentId: item.recurringPaymentId,
        payload,
      });
      setResult(response);
      setStep('result');
    } catch (payError) {
      setError(mapPayError(payError));
    }
  };

  const handleRefreshStatus = async () => {
    if (!result) return;
    setError(null);
    try {
      const response =
        method === 'PIX_QR'
          ? await reconcilePixQrMutation.mutateAsync({
              recurringPaymentId: item.recurringPaymentId,
              competence: item.competence,
            })
          : await reconcileBillMutation.mutateAsync({
              recurringPaymentId: item.recurringPaymentId,
              competence: item.competence,
            });
      setResult(response);
    } catch (refreshError) {
      setError(mapPayError(refreshError));
    }
  };

  const handleRetry = () => {
    setStep('account');
    setMethod(hasPixDestination ? 'PIX' : 'PIX_QR');
    setAmountDisplay('');
    setAmount(0);
    setPixPayload('');
    setPixAmountCents(null);
    setBillLine('');
    setSimulation(null);
    setResult(null);
    setError(null);
    setCameraKey((current) => current + 1);
  };

  const handlePasteBillLine = async () => {
    try {
      const text = await navigator.clipboard?.readText();
      if (text) setBillLine(text.replace(/\D/g, ''));
    } catch {
      setError(ex.clipboardError);
    }
  };

  const stepTitle = (): string => {
    switch (step) {
      case 'account':
        return ex.accountTitle;
      case 'method':
        return ex.methodTitle;
      case 'pixQrEntry':
        return ex.pixQrScreenTitle;
      case 'pixQrCamera':
      case 'boletoCamera':
        return ex.cameraTitle;
      case 'pixQrPaste':
        return ex.pixQrScreenTitle;
      case 'pixConfirmation':
        return ex.pixConfirmTitle;
      case 'boletoEntry':
      case 'boletoLine':
        return ex.methodBill;
      case 'boletoConfirmation':
        return ex.billReviewTitle;
      case 'result': {
        if (!result) return ex.resultSentTitle;
        if (result.status === 'PAID') return ex.resultPaidTitle;
        if (result.status === 'ALREADY_PAID') return ex.resultAlreadyPaidTitle;
        if (result.status === 'BLOCKED') return ex.resultBlockedTitle;
        if (result.status === 'FAILED') return ex.resultFailedTitle;
        if (result.status === 'PROCESSING') return ex.resultSentTitle;
        return ex.resultUnknownTitle;
      }
      default:
        return ex.accountTitle;
    }
  };

  const renderBody = () => {
    switch (step) {
      case 'account':
        return (
          <div className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {ex.accountSubtitle}
            </p>
            <FormField label={ex.accountLabel} required htmlFor="recurring-exec-account">
              <Select
                id="recurring-exec-account"
                value={accountId}
                onChange={(event) => {
                  setAccountId(event.target.value);
                  setError(null);
                }}
              >
                <option value="">{ex.accountPlaceholder}</option>
                {accounts.map((account) => (
                  <option
                    key={account.availabilityAccountId}
                    value={account.availabilityAccountId}
                  >
                    {account.accountName}
                    {account.bankName ? ` · ${account.bankName}` : ''}
                  </option>
                ))}
              </Select>
            </FormField>
            {accounts.length === 0 && (
              <p className="text-[11px] text-rose-600 dark:text-rose-400">
                {ex.errorBankUnavailable}
              </p>
            )}
          </div>
        );

      case 'method':
        return (
          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <PaymentChoiceCard
                icon={<QrCode className="w-8 h-8" />}
                title={ex.methodPixQr}
                description={ex.methodPixQrDescription}
                onClick={() => chooseMethod('PIX_QR')}
              />
              <PaymentChoiceCard
                icon={<Barcode className="w-8 h-8" />}
                title={ex.methodBill}
                description={ex.methodBillDescription}
                onClick={() => chooseMethod('BILL')}
              />
            </div>
          </div>
        );

      case 'pixQrEntry':
        return (
          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {ex.pixEntryHeading}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <PaymentChoiceCard
                icon={<QrCode className="w-8 h-8" />}
                title={ex.pixScanTitle}
                description={ex.pixScanDescription}
                onClick={() => {
                  setError(null);
                  setCameraKey((current) => current + 1);
                  setStep('pixQrCamera');
                }}
              />
              <PaymentChoiceCard
                icon={<ClipboardPaste className="w-8 h-8" />}
                title={ex.pixPasteCardTitle}
                description={ex.pixPasteCardDescription}
                onClick={() => {
                  setError(null);
                  setStep('pixQrPaste');
                }}
              />
            </div>
          </div>
        );

      case 'pixQrCamera':
        return (
          <BarcodeScanner
            key={`pix-camera-${cameraKey}`}
            formats={['qr_code']}
            onDetected={(value) => {
              void handlePixQrPayload(value);
            }}
          />
        );

      case 'pixQrPaste':
        return (
          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80">
            <FormField
              label={ex.pixPayloadLabel}
              required
              htmlFor="recurring-pix-payload"
            >
              <Textarea
                id="recurring-pix-payload"
                value={pixPayload}
                rows={5}
                placeholder={ex.pixPayloadPlaceholder}
                onChange={(event) => {
                  setPixPayload(event.target.value);
                  setError(null);
                }}
              />
            </FormField>
          </div>
        );

      case 'pixConfirmation':
        return (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label={ex.fieldCompetence}>{competenceText}</Field>
              {method === 'PIX' && !isFixed ? (
                <FormField
                  label={ex.fieldAmount}
                  required
                  htmlFor="recurring-pix-amount"
                >
                  <MoneyInput
                    id="recurring-pix-amount"
                    value={amountDisplay}
                    currencySymbol={currencySymbol}
                    onChange={(formatted, numeric) => {
                      setAmountDisplay(formatted);
                      setAmount(numeric);
                      setError(null);
                    }}
                  />
                </FormField>
              ) : (
                <Field label={ex.fieldAmount}>
                  {money(
                    method === 'PIX_QR' ? pixQrAmount : pixConfiguredAmount
                  )}
                </Field>
              )}
              <Field label={ex.pixDestinationLabel}>
                {method === 'PIX_QR'
                  ? ex.methodPixQr
                  : item.pixDestination?.pixKey || '—'}
              </Field>
              <Field label={tr.dueDay}>{dueDate}</Field>
              <Field label={ex.fieldAccount}>{accountName}</Field>
            </div>

            {method === 'PIX_QR' && isFixed && item.amount !== undefined && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {ex.amountFromConfig}: {money(item.amount)}
              </p>
            )}

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#462371] dark:text-purple-300 shrink-0 mt-0.5" />
              <span>{ex.pixSendNote}</span>
            </div>
          </div>
        );

      case 'boletoEntry':
        return (
          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {ex.billEntryHeading}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <PaymentChoiceCard
                icon={<Barcode className="w-8 h-8" />}
                title={ex.billScanTitle}
                description={ex.billScanDescription}
                onClick={() => {
                  setError(null);
                  setCameraKey((current) => current + 1);
                  setStep('boletoCamera');
                }}
              />
              <PaymentChoiceCard
                icon={<ClipboardPaste className="w-8 h-8" />}
                title={ex.billLineCardTitle}
                description={ex.billLineCardDescription}
                onClick={() => {
                  setError(null);
                  setStep('boletoLine');
                }}
              />
            </div>
          </div>
        );

      case 'boletoCamera':
        return (
          <BarcodeScanner
            key={`bill-camera-${cameraKey}`}
            formats={['itf', 'itf14']}
            onDetected={handleBoletoScan}
          />
        );

      case 'boletoLine':
        return (
          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-3">
            <FormField
              label={ex.billLineLabel}
              required
              htmlFor="recurring-bill-line"
            >
              <Input
                id="recurring-bill-line"
                value={billLine}
                inputMode="numeric"
                placeholder={ex.billLinePlaceholder}
                onChange={(event) => {
                  setBillLine(event.target.value);
                  setError(null);
                }}
              />
            </FormField>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {ex.billEntryHelp}
            </p>
          </div>
        );

      case 'boletoConfirmation':
        return (
          <div className="space-y-5">
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {ex.billReviewSubtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label={ex.billBeneficiary}>
                {billSlip?.beneficiaryName ||
                  billSlip?.companyName ||
                  '—'}
              </Field>
              <Field label={ex.billDocument}>
                {billSlip?.beneficiaryCpfCnpj || '—'}
              </Field>
              <Field label={ex.billValue}>{money(
                billSlip?.valueInCents !== undefined
                  ? billSlip.valueInCents / 100
                  : undefined
              )}</Field>
              <Field label={ex.billOriginalValue}>{money(
                billSlip?.originalValueInCents !== undefined
                  ? billSlip.originalValueInCents / 100
                  : undefined
              )}</Field>
              <Field label={ex.billDueDate}>{date(billSlip?.dueDate)}</Field>
              <Field label={ex.billBank}>{billSlip?.bank || '—'}</Field>
              <Field label={ex.billFee}>{money(
                simulation?.feeInCents !== undefined && simulation?.feeInCents !== null
                  ? simulation.feeInCents / 100
                  : undefined
              )}</Field>
              <Field label={ex.billDiscount}>{money(
                billSlip?.totalDiscountValueInCents !== undefined
                  ? billSlip.totalDiscountValueInCents / 100
                  : billSlip?.discountValueInCents !== undefined
                    ? billSlip.discountValueInCents / 100
                    : undefined
              )}</Field>
              <Field label={ex.billInterest}>{money(
                billSlip?.interestValueInCents !== undefined
                  ? billSlip.interestValueInCents / 100
                  : undefined
              )}</Field>
              <Field label={ex.billFine}>{money(
                billSlip?.fineValueInCents !== undefined
                  ? billSlip.fineValueInCents / 100
                  : undefined
              )}</Field>
              <Field label={ex.billMinDate}>
                {date(simulation?.minimumScheduleDate || undefined)}
              </Field>
              <Field label={ex.billValueChange}>
                {billSlip?.allowChangeValue === undefined
                  ? '—'
                  : billSlip.allowChangeValue
                    ? ex.billYes
                    : ex.billNo}
              </Field>
            </div>

            {isFixed && item.amount !== undefined && (
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300">
                {ex.billConfiguredValue}: {money(item.amount)}
              </div>
            )}

            {billValueDifference && (
              <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{ex.billDifference}</span>
              </div>
            )}
          </div>
        );

      case 'result': {
        if (!result) {
          return (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {ex.resultUnknownDescription}
            </p>
          );
        }

        const outcome = result.status;
        const isPaid = outcome === 'PAID' || outcome === 'ALREADY_PAID';
        const isBlocked = outcome === 'BLOCKED';
        const isFailed = outcome === 'FAILED';
        const isProcessing = outcome === 'PROCESSING';
        const outcomeMeta = payOutcomeMeta(outcome, tr);
        const resultAmount =
          result.providerValueInCents !== undefined
            ? result.providerValueInCents / 100
            : result.amount;
        const title = isPaid
          ? ex.resultPaidTitle
          : isBlocked
            ? ex.resultBlockedTitle
            : isFailed
              ? ex.resultFailedTitle
              : isProcessing
                ? ex.resultSentTitle
                : ex.resultUnknownTitle;
        const description = isPaid
          ? outcome === 'ALREADY_PAID'
            ? ex.resultAlreadyPaidDescription
            : ex.resultPaidDescription
          : isBlocked
            ? ex.resultBlockedDescription
            : isFailed
              ? ex.resultFailedDescription
              : isProcessing
                ? ex.resultSentDescription
                : ex.resultUnknownDescription;

        return (
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              {isPaid ? (
                <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0" />
              ) : isBlocked ? (
                <PauseCircle className="w-7 h-7 text-amber-600 dark:text-amber-400 shrink-0" />
              ) : isFailed ? (
                <AlertTriangle className="w-7 h-7 text-rose-600 dark:text-rose-400 shrink-0" />
              ) : isProcessing ? (
                <Clock className="w-7 h-7 text-blue-600 dark:text-blue-400 shrink-0" />
              ) : (
                <HelpCircle className="w-7 h-7 text-slate-400 shrink-0" />
              )}
              <div className="space-y-1">
                <h3 className="text-sm font-black text-slate-900 dark:text-white">
                  {title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label={ex.fieldCompetence}>{competenceText}</Field>
              <Field label={ex.fieldAmount}>
                {money(resultAmount ?? pixConfiguredAmount)}
              </Field>
              <Field label={ex.fieldMethod}>
                {methodLabel(method, tr)}
              </Field>
              <Field label={ex.fieldAccount}>{accountName}</Field>
              <Field label={ex.fieldStatus}>
                <Badge variant={outcomeMeta.variant} size="sm">
                  {outcomeMeta.label}
                </Badge>
              </Field>
            </div>

            {isProcessing && (
              <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/70 text-xs text-blue-800 dark:text-blue-200">
                {ex.resultSentNote}
              </div>
            )}
          </div>
        );
      }

      default:
        return null;
    }
  };

  const renderFooter = () => {
    const cancel = (
      <Button
        key="cancel"
        type="button"
        variant="outline"
        size="md"
        disabled={isBusy}
        onClick={onClose}
      >
        {t.common.cancel}
      </Button>
    );

    switch (step) {
      case 'account':
        return [
          cancel,
          <Button
            key="continue"
            type="button"
            variant="primary"
            size="md"
            disabled={isBusy || !accountId}
            onClick={handleAccountContinue}
          >
            {ex.continueAction}
          </Button>,
        ];

      case 'method':
        return null;

      case 'pixQrEntry':
        return null;

      case 'pixQrCamera':
        return [
          <Button
            key="paste"
            type="button"
            variant="info"
            size="md"
            disabled={isBusy}
            onClick={() => {
              setError(null);
              setStep('pixQrPaste');
            }}
          >
            {ex.pixPasteAction}
          </Button>,
        ];

      case 'pixQrPaste':
        return [
          <Button
            key="decode"
            type="button"
            variant="primary"
            size="md"
            isLoading={decodeMutation.isPending}
            disabled={isBusy || !pixPayload.trim()}
            onClick={() => {
              void handlePixQrPayload(pixPayload);
            }}
          >
            {ex.pixDecodeAction}
          </Button>,
        ];

      case 'pixConfirmation':
        return [
          <Button
            key="confirm"
            type="button"
            variant="primary"
            size="md"
            isLoading={isPaying}
            disabled={isBusy}
            onClick={() => {
              void handlePixConfirm();
            }}
          >
            {ex.pixConfirmAction}
          </Button>,
        ];

      case 'boletoEntry':
        return null;

      case 'boletoCamera':
        return [
          <Button
            key="line"
            type="button"
            variant="info"
            size="md"
            disabled={isBusy}
            onClick={() => {
              setError(null);
              setStep('boletoLine');
            }}
          >
            {ex.billTypeAction}
          </Button>,
        ];

      case 'boletoLine':
        return [
          <Button
            key="paste"
            type="button"
            variant="outline"
            size="md"
            disabled={isBusy}
            onClick={() => {
              void handlePasteBillLine();
            }}
          >
            {ex.billPasteAction}
          </Button>,
          <Button
            key="simulate"
            type="button"
            variant="primary"
            size="md"
            isLoading={simulateMutation.isPending}
            disabled={isBusy || !billLine.trim()}
            onClick={simulateTypedBill}
          >
            {ex.billSimulateAction}
          </Button>,
        ];

      case 'boletoConfirmation':
        return [
          <Button
            key="pay"
            type="button"
            variant="primary"
            size="md"
            isLoading={isPaying}
            disabled={isBusy}
            onClick={() => {
              void handleBoletoConfirm();
            }}
          >
            {ex.billPayAction}
          </Button>,
        ];

      case 'result': {
        if (!result) {
          return [
            <Button
              key="close"
              type="button"
              variant="outline"
              size="md"
              onClick={onClose}
            >
              {t.common.close}
            </Button>,
          ];
        }

        const canRefresh =
          (result.status === 'PROCESSING' || result.status === 'BLOCKED') &&
          (method === 'PIX_QR' || method === 'BILL');
        const canRetry = result.status === 'FAILED';

        return [
          <Button
            key="close"
            type="button"
            variant="outline"
            size="md"
            onClick={onClose}
          >
            {t.common.close}
          </Button>,
          canRefresh ? (
            <Button
              key="refresh"
              type="button"
              variant="outline"
              size="md"
              icon={<RefreshCw className="w-4 h-4" />}
              isLoading={isReconciling}
              disabled={isBusy}
              onClick={() => {
                void handleRefreshStatus();
              }}
            >
              {ex.resultRefreshAction}
            </Button>
          ) : null,
          canRetry ? (
            <Button
              key="retry"
              type="button"
              variant="primary"
              size="md"
              icon={<RefreshCw className="w-4 h-4" />}
              disabled={isBusy}
              onClick={handleRetry}
            >
              {ex.resultRetryAction}
            </Button>
          ) : null,
        ];
      }

      default:
        return cancel;
    }
  };

  const footerContent = renderFooter();

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="3xl">
      <Modal.Header
        title={stepTitle()}
        subtitle={`${item.name} · ${competenceHeading}`}
        onClose={onClose}
        onBack={
          step !== 'account' && step !== 'result' ? goBack : undefined
        }
        backLabel={ex.backAction}
      />

      <Modal.Body>
        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-5">
          <RecurringPaymentContextSummary
            item={item}
            currencySymbol={currencySymbol}
            locale={locale}
            accountName={accountId ? accountName : undefined}
            paymentMethod={
              step !== 'account' && step !== 'method'
                ? methodLabel(method, tr)
                : undefined
            }
          />
          <div className="min-w-0 space-y-4">
            {error && <ErrorNotice message={error} />}
            {renderBody()}
          </div>
        </div>
      </Modal.Body>

      {footerContent && (
        <Modal.Footer className="flex-wrap">{footerContent}</Modal.Footer>
      )}
    </Modal>
  );
};
