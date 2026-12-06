import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  Calendar,
  HandCoins,
  Plus,
  Trash2,
  User,
} from 'lucide-react';
import {
  AccountReceivableDebtorType,
  AccountReceivableType,
} from '../../services/accountReceivableApiService';
import { useCreateAccountReceivableMutation } from '../../hooks/useAccountReceivableApiQueries';
import { useDashboardAvailabilityAccountsQuery } from '../../hooks/useDashboardApiQueries';
import { useFinancialConceptsQuery } from '../../hooks/useFinancialRecordsApiQueries';
import { useChurchMembersQuery } from '../../hooks/useMemberApiQueries';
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
import { VoucherUpload } from '../common/VoucherUpload';
import { FinancialConceptSelect } from '../common/FinancialConceptSelect';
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

interface AddAccountReceivableModalProps {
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

const RECEIVABLE_TYPES: AccountReceivableType[] = [
  'CONTRIBUTION',
  'LOAN',
  'SERVICE',
  'INTERINSTITUTIONAL',
  'RENTAL',
  'FINANCIAL',
  'LEGAL',
];

const DEBTOR_TYPES: AccountReceivableDebtorType[] = ['MEMBER', 'EXTERNAL'];

const FORM_ID = 'add-account-receivable-form';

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

export const AddAccountReceivableModal: React.FC<AddAccountReceivableModalProps> = ({
  isOpen,
  onClose,
  onCreated,
}) => {
  const { t } = useTranslation();
  const tr = t.commitments.receivables;
  const tf = tr.form;

  // Session & Tenant context
  const churchSession = useAuthStore((s) => s.churchSession);
  const storeChurch = useGloriaStore((s) => s.church);
  const authCountry = useAuthStore((s) => s.country);
  const currentUser = useAuthStore((s) => s.currentUser);
  const symbolFormatMoney = useAuthStore((s) => s.symbolFormatMoney);
  const currencySymbol = useAuthStore((s) => s.currencySymbol);

  const churchId = churchSession?.churchId || storeChurch.id || '';
  const churchCountry = (churchSession?.country || authCountry || storeChurch.country || 'BR').toUpperCase();
  const isBrazil = churchCountry === 'BR';
  const fallbackSymbol = resolveCurrencySymbol(
    symbolFormatMoney || currencySymbol || storeChurch.currency || 'R$'
  );
  const createdBy = currentUser?.name || currentUser?.email || 'Admin';

  // Remote catalogs via React Query
  const { data: availabilityAccounts = [] } = useDashboardAvailabilityAccountsQuery();
  const { data: concepts = [] } = useFinancialConceptsQuery();

  // Form state
  const [receivableType, setReceivableType] =
    useState<AccountReceivableType>('CONTRIBUTION');
  const [financialConceptId, setFinancialConceptId] = useState('');
  const [availabilityAccountId, setAvailabilityAccountId] = useState('');
  const [description, setDescription] = useState('');
  const [voucher, setVoucher] = useState<File | undefined>();

  // Debtor state
  const [debtorType, setDebtorType] = useState<AccountReceivableDebtorType>('MEMBER');
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [debtorDNI, setDebtorDNI] = useState('');
  const [debtorName, setDebtorName] = useState('');
  const [debtorPhone, setDebtorPhone] = useState('');
  const [debtorEmail, setDebtorEmail] = useState('');
  const [debtorAddress, setDebtorAddress] = useState('');

  // Members catalog (fetched only when modal is open and debtorType === 'MEMBER')
  const { data: members = [], isLoading: isMembersLoading } = useChurchMembersQuery(
    isOpen && debtorType === 'MEMBER'
  );

  const memberOptions: SearchableSelectOption[] = useMemo(
    () =>
      members.map((m) => ({
        value: m.memberId,
        label: m.name,
        sublabel: m.dni || undefined,
        keywords: `${m.name} ${m.dni} ${m.email} ${m.phone}`,
      })),
    [members]
  );

  // Installments state
  const [scheduleMode, setScheduleMode] = useState<'single' | 'multiple'>('single');
  const [singleAmountDisplay, setSingleAmountDisplay] = useState('');
  const [singleAmountNumeric, setSingleAmountNumeric] = useState(0);
  const [singleDueDate, setSingleDueDate] = useState(getTodayDateStr);

  const [generatorTotalDisplay, setGeneratorTotalDisplay] = useState('');
  const [generatorTotalNumeric, setGeneratorTotalNumeric] = useState(0);
  const [generatorCount, setGeneratorCount] = useState('3');
  const [generatorFirstDate, setGeneratorFirstDate] = useState(getNextMonthDateStr);
  const [multipleRows, setMultipleRows] = useState<DraftInstallmentRow[]>(() => [
    {
      id: 'inst-row-1',
      amountDisplay: '',
      amountNumeric: 0,
      dueDate: getTodayDateStr(),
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

  const createMutation = useCreateAccountReceivableMutation();

  // Resolve active availability account & currency symbol
  const selectedAccount = useMemo(
    () =>
      availabilityAccounts.find(
        (acc) => acc.availabilityAccountId === availabilityAccountId
      ) || null,
    [availabilityAccounts, availabilityAccountId]
  );

  const requiresVoucher = receivableType === 'LOAN' && Boolean(selectedAccount && selectedAccount.accountType !== 'CASH');

  const activeSymbol = resolveCurrencySymbol(
    selectedAccount?.symbol || fallbackSymbol
  );
  const activeLocale = getLocaleForSymbol(activeSymbol);

  // BR-03: LOAN uses OUTGO concepts ("Empréstimos Concedidos"); future-income types use INCOME
  const conceptFilterType = receivableType === 'LOAN' ? 'OUTGO' : 'INCOME';

  const activeConcepts = useMemo(
    () => concepts.filter((c) => c.active !== false),
    [concepts]
  );

  const totalScheduleAmount = useMemo(() => {
    if (scheduleMode === 'single') return singleAmountNumeric;
    return multipleRows.reduce((sum, r) => sum + (r.amountNumeric || 0), 0);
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

  const handleReceivableTypeChange = (nextType: AccountReceivableType) => {
    setReceivableType(nextType);
    clearFieldError('type');

    // Clear selected concept if its type no longer matches the new conceptFilterType
    const nextFilterType = nextType === 'LOAN' ? 'OUTGO' : 'INCOME';
    const currentConcept = activeConcepts.find((c) => c.id === financialConceptId);
    if (
      currentConcept &&
      currentConcept.type?.toUpperCase() !== nextFilterType
    ) {
      setFinancialConceptId('');
    }
  };

  const handleDebtorTypeChange = (nextDebtorType: AccountReceivableDebtorType) => {
    setDebtorType(nextDebtorType);
    setSelectedMemberId('');
    setDebtorDNI('');
    setDebtorName('');
    setDebtorPhone('');
    setDebtorEmail('');
    setDebtorAddress('');
    setErrors((prev) => {
      const next = { ...prev };
      delete next.debtorDNI;
      delete next.debtorName;
      delete next.debtorPhone;
      delete next.debtorEmail;
      delete next.debtorAddress;
      return next;
    });
  };

  const handleSelectMember = (memberId: string) => {
    setSelectedMemberId(memberId);
    if (!memberId) {
      setDebtorName('');
      setDebtorDNI('');
      setDebtorPhone('');
      setDebtorEmail('');
      setDebtorAddress('');
      return;
    }

    const member = members.find((m) => m.memberId === memberId);
    if (!member) return;

    setDebtorName(member.name);
    setDebtorDNI(member.dni);
    setDebtorPhone(member.phone);
    setDebtorEmail(member.email);
    setDebtorAddress(member.address);

    setErrors((prev) => {
      const next = { ...prev };
      if (member.name) delete next.debtorName;
      if (member.dni) delete next.debtorDNI;
      if (member.phone) delete next.debtorPhone;
      if (member.email) delete next.debtorEmail;
      if (member.address) delete next.debtorAddress;
      return next;
    });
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
    setMultipleRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== rowId) : prev));
  };

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!receivableType) nextErrors.type = tf.errTypeRequired;
    if (!description.trim()) nextErrors.description = tf.errDescriptionRequired;
    if (!financialConceptId) nextErrors.financialConceptId = tf.errConceptRequired;
    if (!availabilityAccountId) {
      nextErrors.availabilityAccountId = tf.errAccountRequired;
    }

    if (requiresVoucher && !voucher) nextErrors.voucher = tr.voucherRequired;

    if (!debtorDNI.trim()) nextErrors.debtorDNI = tf.errDebtorDniRequired;
    if (!debtorName.trim()) nextErrors.debtorName = tf.errDebtorNameRequired;
    if (!debtorPhone.trim()) nextErrors.debtorPhone = tf.errDebtorPhoneRequired;
    if (!debtorEmail.trim() || !debtorEmail.includes('@')) {
      nextErrors.debtorEmail = tf.errDebtorEmailRequired;
    }
    // Address is only requested for external debtors; for members it comes from the member registry.
    if (debtorType === 'EXTERNAL' && !debtorAddress.trim()) {
      nextErrors.debtorAddress = tf.errDebtorAddressRequired;
    }

    if (scheduleMode === 'single') {
      if (singleAmountNumeric <= 0 || !singleDueDate) {
        nextErrors.installments = tf.errInstallmentInvalid;
      }
    } else {
      if (multipleRows.length === 0) {
        nextErrors.installments = tf.errInstallmentsRequired;
      } else if (
        multipleRows.some((r) => r.amountNumeric <= 0 || !r.dueDate)
      ) {
        nextErrors.installments = tf.errInstallmentInvalid;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) return;

    const installmentsPayload =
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

    try {
      await createMutation.mutateAsync({
        debtor: {
          debtorType,
          debtorDNI: debtorDNI.trim(),
          name: debtorName.trim(),
          phone: debtorPhone.trim(),
          email: debtorEmail.trim(),
          address: debtorAddress.trim(),
        },
        churchId,
        description: description.trim(),
        installments: installmentsPayload,
        type: receivableType,
        financialConceptId,
        createdBy,
        symbol: activeSymbol,
        availabilityAccountId,
        file: requiresVoucher ? voucher : undefined,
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
        icon={<HandCoins className="w-5 h-5 text-[#462371] dark:text-purple-300" />}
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

          {/* Section 1: General & Classification */}
          <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {tf.sectionGeneral}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label={tf.typeLabel} required error={errors.type}>
                <Select
                  value={receivableType}
                  hasError={Boolean(errors.type)}
                  onChange={(e) =>
                    handleReceivableTypeChange(e.target.value as AccountReceivableType)
                  }
                >
                  {RECEIVABLE_TYPES.map((typeOption) => (
                    <option key={typeOption} value={typeOption}>
                      {tr.types[typeOption]}
                    </option>
                  ))}
                </Select>
              </FormField>

              <FormField
                label={tf.accountLabel}
                required
                error={errors.availabilityAccountId}
              >
                <Select
                  value={availabilityAccountId}
                  hasError={Boolean(errors.availabilityAccountId)}
                  onChange={(e) => {
                    setAvailabilityAccountId(e.target.value);
                    clearFieldError('availabilityAccountId');
                  }}
                >
                  <option value="">{tf.accountPlaceholder}</option>
                  {availabilityAccounts.map((acc) => (
                    <option
                      key={acc.availabilityAccountId}
                      value={acc.availabilityAccountId}
                    >
                      {acc.accountName} ({resolveCurrencySymbol(acc.symbol)})
                    </option>
                  ))}
                </Select>
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <FinancialConceptSelect
                  concepts={activeConcepts}
                  filterType={conceptFilterType}
                  value={financialConceptId}
                  label={tf.conceptLabel}
                  placeholder={tf.conceptPlaceholder}
                  required
                  error={errors.financialConceptId || null}
                  onChange={(conceptId) => {
                    setFinancialConceptId(conceptId);
                    clearFieldError('financialConceptId');
                  }}
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  {receivableType === 'LOAN' ? tf.conceptHintLoan : tf.conceptHintIncome}
                </p>
              </div>

              <FormField
                label={tf.descriptionLabel}
                required
                error={errors.description}
              >
                <Input
                  value={description}
                  hasError={Boolean(errors.description)}
                  placeholder={tf.descriptionPlaceholder}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    clearFieldError('description');
                  }}
                />
              </FormField>
            </div>
          </div>

          {requiresVoucher && (
            <VoucherUpload
              file={voucher}
              required
              disabled={createMutation.isPending}
              error={errors.voucher}
              onSelect={(selected) => {
                if (selected.size > 10 * 1024 * 1024 || !(selected.type.startsWith('image/') || selected.type === 'application/pdf' || selected.name.toLowerCase().endsWith('.pdf'))) {
                  setVoucher(undefined);
                  setErrors((previous) => ({ ...previous, voucher: tr.invalidVoucher }));
                  return;
                }
                setVoucher(selected);
                clearFieldError('voucher');
              }}
              onRemove={() => { setVoucher(undefined); clearFieldError('voucher'); }}
            />
          )}

          {/* Section 2: Debtor Information */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#462371] dark:text-purple-300" />
                <span>{tf.sectionDebtor}</span>
              </h3>
              <Badge variant="outline" size="xs">
                {churchCountry}
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label={tf.debtorTypeLabel} required>
                <Select
                  value={debtorType}
                  onChange={(e) =>
                    handleDebtorTypeChange(
                      e.target.value as AccountReceivableDebtorType
                    )
                  }
                >
                  {DEBTOR_TYPES.map((dt) => (
                    <option key={dt} value={dt}>
                      {tr.debtorTypes[dt]}
                    </option>
                  ))}
                </Select>
              </FormField>

              {debtorType === 'MEMBER' && (
                <FormField label={tf.memberSelectLabel}>
                  <SearchableSelect
                    options={memberOptions}
                    value={selectedMemberId}
                    onChange={(memberId) => handleSelectMember(memberId)}
                    placeholder={tf.memberSelectPlaceholder}
                    searchPlaceholder={tf.memberSearchPlaceholder}
                    emptyText={tf.membersEmpty}
                    loadingText={tf.membersLoading}
                    isLoading={isMembersLoading}
                    leftIcon={<User className="w-3.5 h-3.5" />}
                  />
                </FormField>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label={isBrazil ? tf.dniLabelBrazil : tf.dniLabelOther}
                required
                error={errors.debtorDNI}
              >
                <Input
                  value={debtorDNI}
                  hasError={Boolean(errors.debtorDNI)}
                  placeholder={
                    isBrazil ? tf.dniPlaceholderBrazil : tf.dniPlaceholderOther
                  }
                  onChange={(e) => {
                    setDebtorDNI(e.target.value);
                    clearFieldError('debtorDNI');
                  }}
                />
              </FormField>

              <FormField
                label={tf.debtorNameLabel}
                required
                error={errors.debtorName}
              >
                <Input
                  value={debtorName}
                  hasError={Boolean(errors.debtorName)}
                  placeholder={tf.debtorNamePlaceholder}
                  onChange={(e) => {
                    setDebtorName(e.target.value);
                    clearFieldError('debtorName');
                  }}
                />
              </FormField>

              <FormField
                label={tf.debtorPhoneLabel}
                required
                error={errors.debtorPhone}
              >
                <Input
                  value={debtorPhone}
                  hasError={Boolean(errors.debtorPhone)}
                  placeholder={tf.debtorPhonePlaceholder}
                  onChange={(e) => {
                    setDebtorPhone(e.target.value);
                    clearFieldError('debtorPhone');
                  }}
                />
              </FormField>

              <FormField
                label={tf.debtorEmailLabel}
                required
                error={errors.debtorEmail}
              >
                <Input
                  type="email"
                  value={debtorEmail}
                  hasError={Boolean(errors.debtorEmail)}
                  placeholder={tf.debtorEmailPlaceholder}
                  onChange={(e) => {
                    setDebtorEmail(e.target.value);
                    clearFieldError('debtorEmail');
                  }}
                />
              </FormField>
            </div>

            {debtorType === 'EXTERNAL' && (
              <FormField
                label={tf.debtorAddressLabel}
                required
                error={errors.debtorAddress}
              >
                <Input
                  value={debtorAddress}
                  hasError={Boolean(errors.debtorAddress)}
                  placeholder={tf.debtorAddressPlaceholder}
                  onChange={(e) => {
                    setDebtorAddress(e.target.value);
                    clearFieldError('debtorAddress');
                  }}
                />
              </FormField>
            )}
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
                  id="receivable-single-amount"
                  label={tf.amountLabel}
                  required
                  currencySymbol={activeSymbol}
                  value={singleAmountDisplay}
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
                    onChange={(e) => {
                      setSingleDueDate(e.target.value);
                      clearFieldError('installments');
                    }}
                  />
                </FormField>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Auto-generator bar */}
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                  <MoneyInput
                    id="receivable-gen-total"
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
                      onChange={(e) => setGeneratorCount(e.target.value)}
                    />
                  </FormField>

                  <FormField label={tf.firstDueDateLabel}>
                    <Input
                      type="date"
                      value={generatorFirstDate}
                      onChange={(e) => setGeneratorFirstDate(e.target.value)}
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

                {/* Editable installments list */}
                <div className="space-y-2">
                  {multipleRows.map((row, idx) => (
                    <div
                      key={row.id}
                      className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-[auto_1fr_1fr_auto] gap-2.5 items-center"
                    >
                      <Badge variant="neutral" size="sm" className="font-mono justify-center">
                        #{idx + 1}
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
                        onChange={(e) => {
                          const val = e.target.value;
                          setMultipleRows((prev) =>
                            prev.map((item) =>
                              item.id === row.id ? { ...item, dueDate: val } : item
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
