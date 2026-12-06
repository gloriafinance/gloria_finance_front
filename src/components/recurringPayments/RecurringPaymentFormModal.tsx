import React, { useState } from 'react';
import { AlertTriangle, Repeat } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { FinancialConcept } from '../../types/gloria';
import {
  ApiRecurringPayment,
  RECURRING_PAYMENT_PIX_KEY_TYPES,
  RecurringPaymentConfigurationPayload,
  RecurringPaymentPixKeyType,
  RecurringPaymentType,
} from '../../services/recurringPaymentApiService';
import {
  useCreateRecurringPaymentMutation,
  useUpdateRecurringPaymentMutation,
} from '../../hooks/useRecurringPaymentApiQueries';
import { FinancialConceptSelect } from '../common/FinancialConceptSelect';
import {
  Badge,
  Button,
  FormField,
  Input,
  Modal,
  MoneyInput,
  SearchableSelect,
  Select,
  Switch,
} from '../ui';
import {
  getRecurringPaymentErrorDetails,
  pixKeyInputMode,
  toMoneyInputValue,
} from './recurringPaymentUtils';

interface RecurringPaymentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  recurringPayment?: ApiRecurringPayment | null;
  concepts: FinancialConcept[];
  costCenters: Array<{ id: string; name: string }>;
  currencySymbol: string;
  onSaved: (message: string) => void;
}

type FormFieldKey =
  | 'name'
  | 'financialConceptId'
  | 'costCenterId'
  | 'amount'
  | 'dayOfMonth'
  | 'pixKeyType'
  | 'pixKey';

type FormErrors = Partial<Record<FormFieldKey, string>>;

const FORM_ID = 'recurring-payment-form';
const DAY_OPTIONS = Array.from({ length: 31 }, (_, index) => String(index + 1));

export const RecurringPaymentFormModal: React.FC<RecurringPaymentFormModalProps> = ({
  isOpen,
  onClose,
  recurringPayment,
  concepts,
  costCenters,
  currencySymbol,
  onSaved,
}) => {
  const { t } = useTranslation();
  const tr = t.recurringPayments;
  const tf = tr.form;

  const isEditing = Boolean(recurringPayment);

  const [name, setName] = useState(recurringPayment?.name ?? '');
  const [financialConceptId, setFinancialConceptId] = useState(
    recurringPayment?.financialConceptId ?? ''
  );
  const [costCenterId, setCostCenterId] = useState(
    recurringPayment?.costCenterId ?? ''
  );
  const [type, setType] = useState<RecurringPaymentType>(
    recurringPayment?.type ?? 'FIXED'
  );
  const [amountDisplay, setAmountDisplay] = useState(
    toMoneyInputValue(recurringPayment?.amount, currencySymbol)
  );
  const [amountNumeric, setAmountNumeric] = useState(
    recurringPayment?.amount ?? 0
  );
  const [dayOfMonth, setDayOfMonth] = useState(
    recurringPayment ? String(recurringPayment.dayOfMonth) : ''
  );
  const [isActive, setIsActive] = useState(
    recurringPayment ? recurringPayment.status === 'ACTIVE' : true
  );
  const [pixEnabled, setPixEnabled] = useState(
    Boolean(recurringPayment?.pixDestination)
  );
  const [pixKeyType, setPixKeyType] = useState<RecurringPaymentPixKeyType | ''>(
    recurringPayment?.pixDestination?.pixKeyType ?? ''
  );
  const [pixKey, setPixKey] = useState(
    recurringPayment?.pixDestination?.pixKey ?? ''
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const createMutation = useCreateRecurringPaymentMutation();
  const updateMutation = useUpdateRecurringPaymentMutation();
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const clearError = (field: FormFieldKey) => {
    setSubmitError(null);
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!name.trim()) next.name = tf.validationName;
    if (!financialConceptId) next.financialConceptId = tf.validationConcept;
    if (!costCenterId) next.costCenterId = tf.validationCostCenter;
    if (type === 'FIXED' && (!amountNumeric || amountNumeric <= 0)) {
      next.amount = tf.validationAmount;
    }
    if (!dayOfMonth) next.dayOfMonth = tf.validationDay;
    if (pixEnabled) {
      if (!pixKeyType) next.pixKeyType = tf.validationPixType;
      if (!pixKey.trim()) next.pixKey = tf.validationPixKey;
    }

    return next;
  };

  const resolveSubmitError = (error: unknown): string => {
    const { status, code } = getRecurringPaymentErrorDetails(error);

    if (status === 403) return tf.errorForbidden;

    switch (code) {
      case 'RECURRING_PAYMENT_FINANCIAL_CONCEPT_INVALID':
        return tf.errorConceptInvalid;
      case 'RECURRING_PAYMENT_COST_CENTER_INVALID':
        return tf.errorCostCenterInvalid;
      case 'RECURRING_PAYMENT_IN_PROGRESS':
        return tf.errorInProgress;
      case 'RECURRING_PAYMENT_PAYLOAD_INVALID':
      case 'RECURRING_PAYMENT_AMOUNT_REQUIRED':
      case 'RECURRING_PAYMENT_AMOUNT_FORBIDDEN':
      case 'RECURRING_PAYMENT_FIXED_AMOUNT_REQUIRED':
      case 'RECURRING_PAYMENT_VARIABLE_AMOUNT_FORBIDDEN':
      case 'RECURRING_PAYMENT_DAY_OF_MONTH_INVALID':
        return tf.errorPayloadInvalid;
      case 'RECURRING_PAYMENT_PIX_KEY_REQUIRED':
        return tf.validationPixKey;
      default:
        return tf.errorGeneric;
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

    const payload: RecurringPaymentConfigurationPayload = {
      name: name.trim(),
      financialConceptId,
      costCenterId,
      type,
      ...(type === 'FIXED' ? { amount: amountNumeric } : {}),
      dayOfMonth: Number(dayOfMonth),
      status: isEditing ? (isActive ? 'ACTIVE' : 'INACTIVE') : 'ACTIVE',
      ...(pixEnabled
        ? {
            pixDestination: {
              pixKey: pixKey.trim(),
              pixKeyType: pixKeyType as RecurringPaymentPixKeyType,
            },
          }
        : {}),
    };

    try {
      if (recurringPayment) {
        await updateMutation.mutateAsync({
          recurringPaymentId: recurringPayment.recurringPaymentId,
          payload,
        });
        onSaved(tr.toastUpdated);
      } else {
        await createMutation.mutateAsync(payload);
        onSaved(tr.toastCreated);
      }
      onClose();
    } catch (error) {
      setSubmitError(resolveSubmitError(error));
    }
  };

  const handleTypeChange = (nextType: RecurringPaymentType) => {
    setType(nextType);
    if (nextType === 'VARIABLE') {
      setAmountDisplay('');
      setAmountNumeric(0);
      clearError('amount');
    }
  };

  const handlePixEnabledChange = (enabled: boolean) => {
    setPixEnabled(enabled);
    if (!enabled) {
      clearError('pixKeyType');
      clearError('pixKey');
    }
  };

  const handlePixKeyTypeChange = (nextType: RecurringPaymentPixKeyType | '') => {
    setPixKeyType(nextType);
    setPixKey('');
    clearError('pixKeyType');
    clearError('pixKey');
  };

  const costCenterOptions = costCenters.map((costCenter) => ({
    value: costCenter.id,
    label: costCenter.name,
  }));

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <Modal.Header
        title={isEditing ? tf.formEditTitle : tf.formCreateTitle}
        subtitle={tf.formSubtitle}
        icon={<Repeat className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
        onClose={onClose}
      />

      <Modal.Body>
        <form id={FORM_ID} onSubmit={handleSubmit} className="space-y-5">
          {submitError && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 flex items-start gap-2.5 text-xs text-rose-800 dark:text-rose-200">
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {tf.sectionBasic}
            </h3>

            <FormField
              label={tf.nameLabel}
              required
              error={errors.name}
              htmlFor="recurring-name"
            >
              <Input
                id="recurring-name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  clearError('name');
                }}
                hasError={Boolean(errors.name)}
                placeholder={tf.namePlaceholder}
              />
            </FormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label={tf.conceptLabel} required>
                <FinancialConceptSelect
                  concepts={concepts}
                  autoFetch={false}
                  value={financialConceptId}
                  onChange={(conceptId) => {
                    setFinancialConceptId(conceptId);
                    clearError('financialConceptId');
                  }}
                  placeholder={tf.conceptPlaceholder}
                  filterType="OUTGO"
                  error={errors.financialConceptId}
                />
              </FormField>

              <FormField label={tf.costCenterLabel} required error={errors.costCenterId}>
                <SearchableSelect
                  options={costCenterOptions}
                  value={costCenterId}
                  onChange={(value) => {
                    setCostCenterId(value);
                    clearError('costCenterId');
                  }}
                  placeholder={tf.costCenterPlaceholder}
                  hasError={Boolean(errors.costCenterId)}
                  clearable={false}
                />
              </FormField>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {tf.sectionRecurrence}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label={tr.typeLabel} required>
                <Select
                  value={type}
                  onChange={(event) =>
                    handleTypeChange(event.target.value as RecurringPaymentType)
                  }
                >
                  <option value="FIXED">{tr.typeFixed}</option>
                  <option value="VARIABLE">{tr.typeVariable}</option>
                </Select>
              </FormField>

              {type === 'FIXED' && (
                <FormField
                  label={tf.amountLabel}
                  required
                  error={errors.amount}
                  htmlFor="recurring-amount"
                >
                  <MoneyInput
                    id="recurring-amount"
                    value={amountDisplay}
                    onChange={(formatted, numeric) => {
                      setAmountDisplay(formatted);
                      setAmountNumeric(numeric);
                      clearError('amount');
                    }}
                    currencySymbol={currencySymbol}
                  />
                </FormField>
              )}

              <FormField
                label={tf.dayOfMonthLabel}
                required
                error={errors.dayOfMonth}
                htmlFor="recurring-day"
              >
                <Select
                  id="recurring-day"
                  value={dayOfMonth}
                  onChange={(event) => {
                    setDayOfMonth(event.target.value);
                    clearError('dayOfMonth');
                  }}
                  hasError={Boolean(errors.dayOfMonth)}
                >
                  <option value="">{tf.dayOfMonthPlaceholder}</option>
                  {DAY_OPTIONS.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </Select>
              </FormField>
            </div>

            {isEditing ? (
              <Switch
                id="recurring-active"
                checked={isActive}
                onChange={setIsActive}
                label={tr.statusLabel}
                description={
                  isActive ? tf.statusActiveDescription : tf.statusInactiveDescription
                }
              />
            ) : (
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {tf.createStatusNote}
              </p>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-4">
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                {tf.sectionPix}
              </h3>
              <Badge variant="outline" size="xs">
                {tf.optional}
              </Badge>
            </div>

            <Switch
              id="recurring-pix-enabled"
              checked={pixEnabled}
              onChange={handlePixEnabledChange}
              label={tf.pixEnableLabel}
              description={tf.pixEnableDescription}
            />

            {pixEnabled && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label={tf.pixKeyTypeLabel}
                  required
                  error={errors.pixKeyType}
                  htmlFor="recurring-pix-type"
                >
                  <Select
                    id="recurring-pix-type"
                    value={pixKeyType}
                    onChange={(event) =>
                      handlePixKeyTypeChange(
                        event.target.value as RecurringPaymentPixKeyType | ''
                      )
                    }
                    hasError={Boolean(errors.pixKeyType)}
                  >
                    <option value="">{tf.pixKeyTypePlaceholder}</option>
                    {RECURRING_PAYMENT_PIX_KEY_TYPES.map((keyType) => (
                      <option key={keyType} value={keyType}>
                        {tr.pixKeyTypes[keyType]}
                      </option>
                    ))}
                  </Select>
                </FormField>

                <FormField
                  label={tf.pixKeyLabel}
                  required
                  error={errors.pixKey}
                  htmlFor="recurring-pix-key"
                >
                  <Input
                    id="recurring-pix-key"
                    value={pixKey}
                    onChange={(event) => {
                      setPixKey(event.target.value);
                      clearError('pixKey');
                    }}
                    hasError={Boolean(errors.pixKey)}
                    placeholder={tf.pixKeyPlaceholder}
                    inputMode={pixKeyInputMode(pixKeyType)}
                    type="text"
                  />
                </FormField>
              </div>
            )}

            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {tf.pixHint}
            </p>
          </div>
        </form>
      </Modal.Body>

      <Modal.Footer>
        <Button
          type="button"
          variant="outline"
          size="md"
          disabled={isSubmitting}
          onClick={onClose}
        >
          {t.common.cancel}
        </Button>
        <Button
          type="submit"
          form={FORM_ID}
          variant="primary"
          size="md"
          isLoading={isSubmitting}
        >
          {isSubmitting
            ? tf.submitting
            : isEditing
              ? tf.submitEdit
              : tf.submitCreate}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
