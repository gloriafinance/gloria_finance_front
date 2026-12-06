import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Calculator,
  Calendar,
  CreditCard,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  AccountPayableDocumentType,
  AccountPayableTaxStatus,
} from '../../services/accountPayableApiService';
import { useCreateAccountPayableMutation } from '../../hooks/useAccountPayableApiQueries';
import { useSuppliersQuery } from '../../hooks/usePurchaseApiQueries';
import { useAuthStore } from '../../store/useAuthStore';
import { useGloriaStore } from '../../store/useGloriaStore';
import { useTranslation } from '../../i18n/useTranslation';
import {
  CurrencyFormatter,
  formatCurrency,
  getLocaleForSymbol,
  resolveCurrencySymbol,
} from '../../lib/formatters';
import { generateInstallments } from '../../lib/installments';
import {
  Badge,
  Button,
  FormField,
  Input,
  Modal,
  MoneyInput,
  SearchableSelect,
  SearchableSelectOption,
  Select,
} from '../ui';

interface AddAccountPayableModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (message: string) => void;
}

interface DraftInstallmentRow {
  id: string;
  amountDisplay: string;
  amountNumeric: number;
  dueDate: string;
}

const DOCUMENT_TYPES: AccountPayableDocumentType[] = [
  'INVOICE',
  'RECEIPT',
  'CONTRACT',
  'OTHER',
];

const TAX_STATUSES: AccountPayableTaxStatus[] = [
  'TAXED',
  'EXEMPT',
  'SUBSTITUTION',
  'NOT_APPLICABLE',
];

const FORM_ID = 'add-account-payable-form';

function getTodayDateStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function getNextMonthDateStr(): string {
  const date = new Date();
  date.setMonth(date.getMonth() + 1);
  return date.toISOString().slice(0, 10);
}

function toMoneyDisplay(amount: number, symbol: string): string {
  if (!amount || isNaN(amount) || amount <= 0) return '';
  const digits = String(Math.round(amount * 100));
  return CurrencyFormatter.formatInput(digits, symbol);
}

export const AddAccountPayableModal: React.FC<AddAccountPayableModalProps> = ({
  isOpen,
  onClose,
  onCreated,
}) => {
  const { t } = useTranslation();
  const tp = t.commitments.payables;
  const tf = tp.form;

  // Session & tenant context
  const churchSession = useAuthStore((s) => s.churchSession);
  const storeChurch = useGloriaStore((s) => s.church);
  const currentUser = useAuthStore((s) => s.currentUser);
  const symbolFormatMoney = useAuthStore((s) => s.symbolFormatMoney);
  const currencySymbol = useAuthStore((s) => s.currencySymbol);

  const churchId = churchSession?.churchId || storeChurch.id || '';
  const createdBy = currentUser?.name || currentUser?.email || 'Admin';
  const activeSymbol = resolveCurrencySymbol(
    symbolFormatMoney || currencySymbol || storeChurch.currency || 'R$'
  );
  const activeLocale = getLocaleForSymbol(activeSymbol);

  // Suppliers catalog
  const { data: rawSuppliers = [], isLoading: isSuppliersLoading } =
    useSuppliersQuery();

  const supplierOptions: SearchableSelectOption[] = useMemo(
    () =>
      rawSuppliers
        .map((supplier: any) => {
          const id = supplier.supplierId || supplier.id || supplier._id || '';
          return {
            value: String(id),
            label: supplier.name || supplier.tradeName || '—',
            sublabel: supplier.dni || supplier.document || undefined,
            keywords: `${supplier.name || ''} ${supplier.dni || ''} ${
              supplier.email || ''
            }`,
          };
        })
        .filter((option) => Boolean(option.value)),
    [rawSuppliers]
  );

  // General state
  const [supplierId, setSupplierId] = useState('');
  const [description, setDescription] = useState('');

  // Tax document state
  const [documentType, setDocumentType] =
    useState<AccountPayableDocumentType>('INVOICE');
  const [documentNumber, setDocumentNumber] = useState('');
  const [documentDate, setDocumentDate] = useState(getTodayDateStr);
  const [taxStatus, setTaxStatus] = useState<AccountPayableTaxStatus>('TAXED');

  // Installments state
  const [scheduleMode, setScheduleMode] = useState<'single' | 'multiple'>('single');
  const [singleAmountDisplay, setSingleAmountDisplay] = useState('');
  const [singleAmountNumeric, setSingleAmountNumeric] = useState(0);
  const [singleDueDate, setSingleDueDate] = useState(getNextMonthDateStr);

  const [generatorTotalDisplay, setGeneratorTotalDisplay] = useState('');
  const [generatorTotalNumeric, setGeneratorTotalNumeric] = useState(0);
  const [generatorCount, setGeneratorCount] = useState('3');
  const [generatorFirstDate, setGeneratorFirstDate] = useState(getNextMonthDateStr);
  const [multipleRows, setMultipleRows] = useState<DraftInstallmentRow[]>(() => [
    {
      id: 'inst-row-1',
      amountDisplay: '',
      amountNumeric: 0,
      dueDate: getNextMonthDateStr(),
    },
    {
      id: 'inst-row-2',
      amountDisplay: '',
      amountNumeric: 0,
      dueDate: getNextMonthDateStr(),
    },
  ]);

  // Validation & API error state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const createMutation = useCreateAccountPayableMutation();

  const totalScheduleAmount = useMemo(() => {
    if (scheduleMode === 'single') return singleAmountNumeric;
    return multipleRows.reduce((sum, row) => sum + (row.amountNumeric || 0), 0);
  }, [scheduleMode, singleAmountNumeric, multipleRows]);

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleGenerateInstallments = () => {
    const count = parseInt(generatorCount, 10);
    if (generatorTotalNumeric <= 0 || isNaN(count) || count < 1) return;

    const generated = generateInstallments(
      generatorTotalNumeric,
      count,
      generatorFirstDate || getTodayDateStr()
    );
    setMultipleRows(
      generated.map((inst) => ({
        id: inst.id,
        amountNumeric: Number(inst.amount.toFixed(2)),
        amountDisplay: toMoneyDisplay(inst.amount, activeSymbol),
        dueDate: inst.dueDate,
      }))
    );
    clearFieldError('installments');
  };

  const handleAddInstallmentRow = () => {
    setMultipleRows((prev) => [
      ...prev,
      {
        id: `inst-row-${Date.now()}-${prev.length + 1}`,
        amountDisplay: '',
        amountNumeric: 0,
        dueDate: getNextMonthDateStr(),
      },
    ]);
    clearFieldError('installments');
  };

  const handleRemoveInstallmentRow = (rowId: string) => {
    setMultipleRows((prev) =>
      prev.length > 1 ? prev.filter((row) => row.id !== rowId) : prev
    );
  };

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!supplierId) nextErrors.supplierId = tf.errSupplierRequired;
    if (!description.trim()) nextErrors.description = tf.errDescriptionRequired;
    if (documentType !== 'OTHER' && !documentNumber.trim()) {
      nextErrors.documentNumber = tf.errDocumentNumberRequired;
    }
    if (!documentDate) nextErrors.documentDate = tf.errDocumentDateRequired;

    if (scheduleMode === 'single') {
      if (singleAmountNumeric <= 0 || !singleDueDate) {
        nextErrors.installments = tf.errInstallmentInvalid;
      }
    } else if (multipleRows.length === 0) {
      nextErrors.installments = tf.errInstallmentsRequired;
    } else if (
      multipleRows.some((row) => row.amountNumeric <= 0 || !row.dueDate)
    ) {
      nextErrors.installments = tf.errInstallmentInvalid;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    if (!validateForm()) return;

    if (!churchId) {
      setSubmitError(tf.errGenericSubmit);
      return;
    }

    const installments =
      scheduleMode === 'single'
        ? [
            {
              amount: Number(singleAmountNumeric.toFixed(2)),
              dueDate: singleDueDate,
            },
          ]
        : multipleRows.map((row) => ({
            amount: Number(row.amountNumeric.toFixed(2)),
            dueDate: row.dueDate,
          }));

    const amountTotal = Number(
      installments.reduce((sum, installment) => sum + installment.amount, 0).toFixed(2)
    );

    try {
      await createMutation.mutateAsync({
        supplierId,
        churchId,
        description: description.trim(),
        amountTotal,
        taxDocument: {
          type: documentType,
          number: documentNumber.trim(),
          date: documentDate,
        },
        installments,
        taxMetadata: { status: taxStatus },
        createdBy,
        symbol: activeSymbol,
      });

      onCreated(tf.successCreated);
      onClose();
    } catch (err: any) {
      setSubmitError(err?.message || tf.errGenericSubmit);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <Modal.Header
        title={tf.modalTitle}
        subtitle={tf.modalSubtitle}
        icon={<CreditCard className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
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

          {/* Section 1: General Information */}
          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {tf.sectionGeneral}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label={tf.supplierLabel}
                required
                error={errors.supplierId}
                hint={!isSuppliersLoading && supplierOptions.length === 0 ? tf.suppliersEmpty : undefined}
              >
                <SearchableSelect
                  options={supplierOptions}
                  value={supplierId}
                  onChange={(value) => {
                    setSupplierId(value);
                    clearFieldError('supplierId');
                  }}
                  placeholder={tf.supplierPlaceholder}
                  searchPlaceholder={tf.supplierSearchPlaceholder}
                  emptyText={tf.suppliersEmpty}
                  loadingText={tf.suppliersLoading}
                  isLoading={isSuppliersLoading}
                  hasError={Boolean(errors.supplierId)}
                  leftIcon={<Building2 className="w-3.5 h-3.5" />}
                />
              </FormField>

              <FormField
                label={tf.descriptionLabel}
                required
                error={errors.description}
              >
                <Input
                  value={description}
                  hasError={Boolean(errors.description)}
                  placeholder={tf.descriptionPlaceholder}
                  onChange={(event) => {
                    setDescription(event.target.value);
                    clearFieldError('description');
                  }}
                />
              </FormField>
            </div>
          </div>

          {/* Section 2: Tax Document */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {tf.documentSection}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormField label={tf.documentTypeLabel} required>
                <Select
                  value={documentType}
                  onChange={(event) =>
                    setDocumentType(
                      event.target.value as AccountPayableDocumentType
                    )
                  }
                >
                  {DOCUMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {tp.documentTypes[type]}
                    </option>
                  ))}
                </Select>
              </FormField>

              <FormField
                label={tf.documentNumberLabel}
                required={documentType !== 'OTHER'}
                error={errors.documentNumber}
              >
                <Input
                  value={documentNumber}
                  hasError={Boolean(errors.documentNumber)}
                  placeholder={tf.documentNumberPlaceholder}
                  onChange={(event) => {
                    setDocumentNumber(event.target.value);
                    clearFieldError('documentNumber');
                  }}
                />
              </FormField>

              <FormField
                label={tf.documentDateLabel}
                required
                error={errors.documentDate}
              >
                <Input
                  type="date"
                  value={documentDate}
                  hasError={Boolean(errors.documentDate)}
                  onChange={(event) => {
                    setDocumentDate(event.target.value);
                    clearFieldError('documentDate');
                  }}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label={tf.taxStatusLabel}>
                <Select
                  value={taxStatus}
                  onChange={(event) =>
                    setTaxStatus(event.target.value as AccountPayableTaxStatus)
                  }
                >
                  {TAX_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {tf.taxStatuses[status]}
                    </option>
                  ))}
                </Select>
              </FormField>
            </div>
          </div>

          {/* Section 3: Installment Schedule */}
          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#462371] dark:text-purple-300" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  {tf.sectionInstallments}
                </h3>
                <Badge variant="purple" size="xs" className="font-mono">
                  {formatCurrency(totalScheduleAmount, activeSymbol, activeLocale)}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="xs"
                  variant={scheduleMode === 'single' ? 'primary' : 'outline'}
                  onClick={() => {
                    setScheduleMode('single');
                    clearFieldError('installments');
                  }}
                >
                  {tf.modeSingle}
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant={scheduleMode === 'multiple' ? 'primary' : 'outline'}
                  onClick={() => {
                    setScheduleMode('multiple');
                    clearFieldError('installments');
                  }}
                >
                  {tf.modeMultiple}
                </Button>
              </div>
            </div>

            {errors.installments && (
              <p className="text-[11px] font-medium text-rose-500">
                {errors.installments}
              </p>
            )}

            {scheduleMode === 'single' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MoneyInput
                  id="payable-single-amount"
                  label={tf.amountLabel}
                  required
                  currencySymbol={activeSymbol}
                  value={singleAmountDisplay}
                  error={errors.installments}
                  onChange={(formatted, numeric) => {
                    setSingleAmountDisplay(formatted);
                    setSingleAmountNumeric(numeric);
                    clearFieldError('installments');
                  }}
                />

                <FormField label={tf.dueDateLabel} required>
                  <Input
                    type="date"
                    value={singleDueDate}
                    onChange={(event) => {
                      setSingleDueDate(event.target.value);
                      clearFieldError('installments');
                    }}
                  />
                </FormField>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                  <MoneyInput
                    id="payable-gen-total"
                    label={tf.totalAmountLabel}
                    currencySymbol={activeSymbol}
                    value={generatorTotalDisplay}
                    onChange={(formatted, numeric) => {
                      setGeneratorTotalDisplay(formatted);
                      setGeneratorTotalNumeric(numeric);
                    }}
                  />

                  <FormField label={tf.installmentCountLabel}>
                    <Input
                      type="number"
                      min={2}
                      max={60}
                      value={generatorCount}
                      onChange={(event) => setGeneratorCount(event.target.value)}
                    />
                  </FormField>

                  <FormField label={tf.firstDueDateLabel}>
                    <Input
                      type="date"
                      value={generatorFirstDate}
                      onChange={(event) => setGeneratorFirstDate(event.target.value)}
                    />
                  </FormField>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    icon={<Calculator className="w-3.5 h-3.5" />}
                    onClick={handleGenerateInstallments}
                    fullWidth
                  >
                    {tf.generateButton}
                  </Button>
                </div>

                <div className="space-y-2">
                  {multipleRows.map((row, index) => (
                    <div
                      key={row.id}
                      className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-[auto_1fr_1fr_auto] gap-2.5 items-center"
                    >
                      <Badge
                        variant="neutral"
                        size="sm"
                        className="font-mono justify-center"
                      >
                        #{index + 1}
                      </Badge>

                      <MoneyInput
                        currencySymbol={activeSymbol}
                        value={row.amountDisplay}
                        onChange={(formatted, numeric) => {
                          setMultipleRows((prev) =>
                            prev.map((item) =>
                              item.id === row.id
                                ? {
                                    ...item,
                                    amountDisplay: formatted,
                                    amountNumeric: numeric,
                                  }
                                : item
                            )
                          );
                          clearFieldError('installments');
                        }}
                      />

                      <Input
                        type="date"
                        value={row.dueDate}
                        onChange={(event) => {
                          const value = event.target.value;
                          setMultipleRows((prev) =>
                            prev.map((item) =>
                              item.id === row.id
                                ? { ...item, dueDate: value }
                                : item
                            )
                          );
                          clearFieldError('installments');
                        }}
                      />

                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        icon={<Trash2 className="w-3.5 h-3.5" />}
                        disabled={multipleRows.length <= 1}
                        onClick={() => handleRemoveInstallmentRow(row.id)}
                        aria-label={tf.removeInstallment}
                      />
                    </div>
                  ))}

                  <div className="flex justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      icon={<Plus className="w-3.5 h-3.5" />}
                      onClick={handleAddInstallmentRow}
                    >
                      {tf.addInstallmentButton}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </form>
      </Modal.Body>

      <Modal.Footer>
        <Button
          type="button"
          variant="outline"
          size="md"
          disabled={createMutation.isPending}
          onClick={onClose}
        >
          {t.common.cancel}
        </Button>
        <Button
          type="submit"
          form={FORM_ID}
          variant="primary"
          size="md"
          isLoading={createMutation.isPending}
        >
          {createMutation.isPending ? tf.submittingButton : tf.submitButton}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
