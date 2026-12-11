import { VoucherUpload } from '../common/VoucherUpload';
import React, { useState, useRef, useMemo } from 'react';
import {
  Calendar,
  Building2,
  FileText,
  CheckCircle2,
  Trash2,
  Sparkles,
  AlertCircle,
  Plus,
  CreditCard,
  FileSpreadsheet,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { CurrencyFormatter } from '../../lib/formatters';
import { PurchaseItemsEditor, EditablePurchaseItem } from './PurchaseItemsEditor';
import { Supplier, CostCenter } from '../../types/gloria';
import { SaveCreditPurchaseInput } from '../../services/purchaseApiService';
import { useReadPurchasePdfMutation } from '../../hooks/usePurchaseApiQueries';
import { FormField, Input, Select, Button, MoneyInput } from '../ui';

interface InstallmentRow {
  id: string;
  amountInput: string;
  amount: number;
  dueDate: string;
}

interface FormPurchaseCreditProps {
  id?: string;
  initialSupplierId?: string;
  suppliers: Supplier[];
  costCenters?: CostCenter[];
  currencySymbol?: string;
  isSubmitting: boolean;
  onSubmit: (payload: SaveCreditPurchaseInput) => Promise<void>;
  onCancel?: () => void;
}

export const FormPurchaseCredit: React.FC<FormPurchaseCreditProps> = ({
  id = 'form-purchase-credit',
  initialSupplierId,
  suppliers,
  costCenters = [],
  currencySymbol = 'R$',
  isSubmitting,
  onSubmit,
  onCancel,
}) => {
  const { t, currentLang } = useTranslation();
  CurrencyFormatter.updateLocale(currentLang);

  const [supplierId, setSupplierId] = useState(initialSupplierId || '');
  const [costCenterId, setCostCenterId] = useState('');
  const [purchaseDate, setPurchaseDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [description, setDescription] = useState('');
  const [taxInput, setTaxInput] = useState('');
  const [tax, setTax] = useState(0);
  const [totalInput, setTotalInput] = useState('');
  const [total, setTotal] = useState(0);

  // Tax Document
  const [taxDocType, setTaxDocType] = useState<
    'INVOICE' | 'RECEIPT' | 'CONTRACT' | 'OTHER'
  >('INVOICE');
  const [taxDocNumber, setTaxDocNumber] = useState('');
  const [taxDocDate, setTaxDocDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );

  // Installments
  const [installments, setInstallments] = useState<InstallmentRow[]>([
    {
      id: 'inst-1',
      amountInput: '',
      amount: 0,
      dueDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
    },
  ]);

  const [items, setItems] = useState<EditablePurchaseItem[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [ocrSuccessMsg, setOcrSuccessMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const ocrMutation = useReadPurchasePdfMutation();

  // Helper placeholder for money
  const moneyPlaceholder = useMemo(
    () => CurrencyFormatter.getPlaceholder(currencySymbol),
    [currencySymbol]
  );

  // Installments sum calculation
  const installmentsSum = useMemo(() => {
    return Number(
      installments
        .reduce((acc, inst) => acc + (Number(inst.amount) || 0), 0)
        .toFixed(2)
    );
  }, [installments]);

  const diffInstallments = useMemo(() => {
    return Math.abs(Number((total - installmentsSum).toFixed(2)));
  }, [total, installmentsSum]);

  // Sync single installment to total
  const syncSingleInstallment = (newTotal: number) => {
    if (installments.length === 1) {
      const d = Math.round(newTotal * 100).toString();
      const formatted = CurrencyFormatter.formatInput(d, currencySymbol);
      setInstallments([
        {
          ...installments[0],
          amount: newTotal,
          amountInput: formatted,
        },
      ]);
    }
  };

  // Handle Total changes manually
  const handleTotalChange = (formatted: string, numeric: number) => {
    if (!formatted) {
      setTotalInput('');
      setTotal(0);
      syncSingleInstallment(0);
      return;
    }
    setTotalInput(formatted);
    setTotal(numeric);
    syncSingleInstallment(numeric);
    setValidationError(null);
  };

  // Handle Tax changes
  const handleTaxChange = (formatted: string, numeric: number) => {
    if (!formatted) {
      setTaxInput('');
      setTax(0);
      const itemsSum = Number(
        items.reduce((acc, it) => acc + (Number(it.total) || 0), 0).toFixed(2)
      );
      setTotal(itemsSum);
      if (itemsSum > 0) {
        const d = Math.round(itemsSum * 100).toString();
        setTotalInput(CurrencyFormatter.formatInput(d, currencySymbol));
      } else {
        setTotalInput('');
      }
      syncSingleInstallment(itemsSum);
      return;
    }
    setTaxInput(formatted);
    setTax(numeric);

    const itemsSum = Number(
      items.reduce((acc, it) => acc + (Number(it.total) || 0), 0).toFixed(2)
    );
    const calculatedTotal = Number((itemsSum + numeric).toFixed(2));
    setTotal(calculatedTotal);
    if (calculatedTotal > 0) {
      const d = Math.round(calculatedTotal * 100).toString();
      setTotalInput(CurrencyFormatter.formatInput(d, currencySymbol));
    }
    syncSingleInstallment(calculatedTotal);
  };

  // Handle Items changes
  const handleItemsChange = (newItems: EditablePurchaseItem[]) => {
    setItems(newItems);
    const itemsSum = Number(
      newItems.reduce((acc, it) => acc + (Number(it.total) || 0), 0).toFixed(2)
    );
    const calculatedTotal = Number((itemsSum + (Number(tax) || 0)).toFixed(2));
    setTotal(calculatedTotal);
    if (calculatedTotal > 0) {
      const d = Math.round(calculatedTotal * 100).toString();
      setTotalInput(CurrencyFormatter.formatInput(d, currencySymbol));
    } else {
      setTotalInput('');
    }
    syncSingleInstallment(calculatedTotal);
    setValidationError(null);
  };

  // Installment handlers
  const handleAddInstallment = () => {
    const nextIdx = installments.length + 1;
    const lastDate =
      installments.length > 0
        ? new Date(installments[installments.length - 1].dueDate)
        : new Date();
    lastDate.setDate(lastDate.getDate() + 30);

    const remaining = Math.max(0, Number((total - installmentsSum).toFixed(2)));
    const remainingFormatted =
      remaining > 0
        ? CurrencyFormatter.formatCurrency(remaining, currencySymbol)
        : '';

    setInstallments((prev) => [
      ...prev,
      {
        id: `inst-${Date.now()}-${nextIdx}`,
        amountInput: remainingFormatted,
        amount: remaining,
        dueDate: lastDate.toISOString().slice(0, 10),
      },
    ]);
  };

  const handleRemoveInstallment = (id: string) => {
    if (installments.length <= 1) return;
    setInstallments((prev) => prev.filter((i) => i.id !== id));
  };

  const handleInstallmentAmountChange = (
    id: string,
    formatted: string,
    numeric: number
  ) => {
    if (!formatted) {
      setInstallments((prev) =>
        prev.map((inst) =>
          inst.id === id ? { ...inst, amountInput: '', amount: 0 } : inst
        )
      );
      return;
    }

    setInstallments((prev) =>
      prev.map((inst) =>
        inst.id === id
          ? { ...inst, amountInput: formatted, amount: numeric }
          : inst
      )
    );
  };

  const handleInstallmentDateChange = (id: string, newDate: string) => {
    setInstallments((prev) =>
      prev.map((inst) =>
        inst.id === id ? { ...inst, dueDate: newDate } : inst
      )
    );
  };

  // Quick split helper
  const handleQuickSplit = (parts: number) => {
    if (total <= 0 || parts <= 0) return;
    const baseAmount = Math.floor((total / parts) * 100) / 100;
    const remainder = Math.round((total - baseAmount * parts) * 100) / 100;

    const newRows: InstallmentRow[] = [];
    const baseDate = new Date(purchaseDate || Date.now());

    for (let i = 0; i < parts; i++) {
      const partDate = new Date(baseDate);
      partDate.setDate(partDate.getDate() + (i + 1) * 30);

      const partAmount =
        i === parts - 1 ? +(baseAmount + remainder).toFixed(2) : baseAmount;
      const d = Math.round(partAmount * 100).toString();
      const partFormatted = CurrencyFormatter.formatInput(d, currencySymbol);

      newRows.push({
        id: `inst-${Date.now()}-${i + 1}`,
        amountInput: partFormatted,
        amount: partAmount,
        dueDate: partDate.toISOString().slice(0, 10),
      });
    }

    setInstallments(newRows);
  };

  // OCR Read PDF handler
  const handlePdfUploadAndOcr = async (selectedFile: File) => {
    setFile(selectedFile);
    setValidationError(null);
    setOcrSuccessMsg(null);

    if (
      selectedFile.type === 'application/pdf' ||
      selectedFile.name.toLowerCase().endsWith('.pdf')
    ) {
      try {
        const ocrData = await ocrMutation.mutateAsync(selectedFile);
        if (ocrData) {
          if (ocrData.total) {
            setTotal(ocrData.total);
            const digits = Math.round(ocrData.total * 100).toString();
            setTotalInput(CurrencyFormatter.formatInput(digits, currencySymbol));
            syncSingleInstallment(ocrData.total);
          }
          if (ocrData.tax !== undefined) {
            setTax(ocrData.tax);
            const digits = Math.round(ocrData.tax * 100).toString();
            setTaxInput(CurrencyFormatter.formatInput(digits, currencySymbol));
          }
          if (ocrData.purchaseDate) {
            setPurchaseDate(ocrData.purchaseDate.slice(0, 10));
            setTaxDocDate(ocrData.purchaseDate.slice(0, 10));
          }
          if (ocrData.description && !description) {
            setDescription(ocrData.description);
          }
          if (ocrData.items && ocrData.items.length > 0) {
            setItems(
              ocrData.items.map((it) => ({
                name: it.name,
                price: it.price,
                quantity: it.quantity,
                total: it.total,
              }))
            );
          }

          setOcrSuccessMsg(t.purchases.modal.ocrSuccess);
        }
      } catch {
        // Silent catch for OCR fallback
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!supplierId) {
      setValidationError(t.purchases.modal.errSupplier);
      return;
    }
    if (!purchaseDate) {
      setValidationError(t.purchases.modal.errDate);
      return;
    }
    if (!description.trim()) {
      setValidationError(t.purchases.modal.errDescription);
      return;
    }
    if (total <= 0) {
      setValidationError(t.purchases.modal.errTotal);
      return;
    }
    if (items.length === 0) {
      setValidationError(t.purchases.modal.errItemsRequired);
      return;
    }
    if (diffInstallments > 0.05) {
      setValidationError(
        `${t.purchases.modal.errInstallmentsMismatch} (${CurrencyFormatter.formatCurrency(
          installmentsSum,
          currencySymbol
        )} vs ${CurrencyFormatter.formatCurrency(total, currencySymbol)})`
      );
      return;
    }

    const payload: SaveCreditPurchaseInput = {
      supplierId,
      costCenterId: costCenterId || undefined,
      purchaseDate,
      description: description.trim(),
      total,
      tax,
      file,
      taxDocument: {
        type: taxDocType,
        number: taxDocNumber.trim(),
        date: taxDocDate || purchaseDate,
      },
      installments: installments.map((inst) => ({
        amount: inst.amount,
        dueDate: inst.dueDate,
      })),
      items: items.map((it) => ({
        name: it.name.trim(),
        price: it.price,
        quantity: it.quantity,
        total: it.total,
      })),
    };

    await onSubmit(payload);
  };

  return (
    <form id={id} onSubmit={handleSubmit} className="space-y-6 text-xs text-slate-700 dark:text-slate-300 font-sans">
      {/* OCR banner notice & trigger */}
      <div className="p-3.5 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-[#462371] dark:text-purple-400 shrink-0" />
          <p className="text-xs text-purple-900 dark:text-purple-200">
            {t.purchases.modal.ocrNotice}
          </p>
        </div>
        <Button
          type="button"
          variant="primary"
          size="xs"
          onClick={() => fileInputRef.current?.click()}
          disabled={ocrMutation.isPending}
          isLoading={ocrMutation.isPending}
          icon={ocrMutation.isPending ? undefined : <FileSpreadsheet className="w-3.5 h-3.5" />}
        >
          {ocrMutation.isPending ? t.purchases.modal.ocrReading : t.purchases.modal.ocrButton}
        </Button>
      </div>

      {/* Success / Error Messages */}
      {ocrSuccessMsg && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{ocrSuccessMsg}</span>
        </div>
      )}

      {validationError && (
        <div className="p-3 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-xl flex items-center gap-2 text-xs text-rose-800 dark:text-rose-300">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Row 1: Supplier, Cost Center & Date */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <FormField
          label={t.purchases.modal.supplier}
          required
        >
          <Select
            leftIcon={<Building2 className="w-3.5 h-3.5 text-slate-400" />}
            value={supplierId}
            onChange={(e) => setSupplierId(e.target.value)}
            required
          >
            <option value="">{t.purchases.modal.selectSupplier}</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} {s.dni ? `(${s.dni})` : ''}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label={t.purchases.modal.costCenter}>
          <Select
            value={costCenterId}
            onChange={(e) => setCostCenterId(e.target.value)}
          >
            <option value="">{t.purchases.allCostCenters}...</option>
            {costCenters.map((cc) => (
              <option key={cc.id} value={cc.id}>
                {cc.name} {cc.code ? `(${cc.code})` : ''}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          label={t.purchases.modal.purchaseDate}
          required
        >
          <Input
            type="date"
            leftIcon={<Calendar className="w-3.5 h-3.5 text-slate-400" />}
            value={purchaseDate}
            onChange={(e) => setPurchaseDate(e.target.value)}
            required
          />
        </FormField>
      </div>

      {/* Row 2: Description */}
      <FormField label={t.purchases.modal.description} required>
        <Input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={t.purchases.modal.descriptionPlaceholder}
          required
        />
      </FormField>

      {/* Items Section */}
      <PurchaseItemsEditor
        items={items}
        onChange={handleItemsChange}
        currencySymbol={currencySymbol}
      />

      {/* Row 3: Total & Tax matching AddRecordModal pattern */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
        <FormField
          label={t.purchases.modal.tax}
          htmlFor="purchase-credit-tax"
        >
          <MoneyInput
            id="purchase-credit-tax"
            currencySymbol={currencySymbol}
            value={taxInput}
            onChange={handleTaxChange}
            placeholder={moneyPlaceholder}
          />
        </FormField>

        <FormField
          label={t.purchases.modal.total}
          htmlFor="purchase-credit-total"
          required
        >
          <MoneyInput
            id="purchase-credit-total"
            currencySymbol={currencySymbol}
            value={totalInput}
            onChange={handleTotalChange}
            placeholder={moneyPlaceholder}
          />
        </FormField>
      </div>

      {/* Tax Document Section */}
      <div className="p-4 bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 rounded-2xl space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
          <FileText className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />
          <span>{t.purchases.modal.taxDocument}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <FormField
            label={t.purchases.modal.taxDocType}
            htmlFor="purchase-credit-tax-doc-type"
          >
            <Select
              id="purchase-credit-tax-doc-type"
              value={taxDocType}
              onChange={(e) =>
                setTaxDocType(
                  e.target.value as 'INVOICE' | 'RECEIPT' | 'CONTRACT' | 'OTHER'
                )
              }
            >
              <option value="INVOICE">{t.purchases.modal.docInvoice}</option>
              <option value="RECEIPT">{t.purchases.modal.docReceipt}</option>
              <option value="CONTRACT">{t.purchases.modal.docContract}</option>
              <option value="OTHER">{t.purchases.modal.docOther}</option>
            </Select>
          </FormField>

          <FormField
            label={t.purchases.modal.taxDocNumber}
            htmlFor="purchase-credit-tax-doc-number"
          >
            <Input
              id="purchase-credit-tax-doc-number"
              type="text"
              value={taxDocNumber}
              onChange={(e) => setTaxDocNumber(e.target.value)}
              placeholder="e.g. NF-004921"
              className="font-mono"
            />
          </FormField>

          <FormField
            label={t.purchases.modal.taxDocDate}
            htmlFor="purchase-credit-tax-doc-date"
          >
            <Input
              id="purchase-credit-tax-doc-date"
              type="date"
              value={taxDocDate}
              onChange={(e) => setTaxDocDate(e.target.value)}
            />
          </FormField>
        </div>
      </div>

      {/* Installments & Due Dates Section */}
      <div className="p-4 bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 rounded-2xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
            <CreditCard className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />
            <span>{t.purchases.modal.installments}</span>
            <span className="text-slate-400 font-normal">
              ({installments.length})
            </span>
          </div>

          {/* Quick Split Buttons */}
          {total > 0 && (
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <span>Dividir em:</span>
              {[2, 3, 4, 6, 12].map((num) => (
                <Button
                  key={num}
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => handleQuickSplit(num)}
                >
                  {num}x
                </Button>
              ))}
            </div>
          )}
        </div>

        {/* Installments List */}
        <div className="space-y-2">
          {installments.map((inst, index) => (
            <div
              key={inst.id}
              className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80"
            >
              <span className="text-[11px] font-bold text-slate-400 w-6 text-center">
                #{index + 1}
              </span>

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <FormField
                  label={t.purchases.modal.amount}
                  htmlFor={`purchase-credit-inst-${inst.id}-amount`}
                >
                  <MoneyInput
                    id={`purchase-credit-inst-${inst.id}-amount`}
                    currencySymbol={currencySymbol}
                    value={inst.amountInput}
                    onChange={(formatted, numeric) =>
                      handleInstallmentAmountChange(inst.id, formatted, numeric)
                    }
                    placeholder={moneyPlaceholder}
                  />
                </FormField>

                <FormField
                  label={t.purchases.modal.dueDate}
                  htmlFor={`purchase-credit-inst-${inst.id}-date`}
                >
                  <Input
                    id={`purchase-credit-inst-${inst.id}-date`}
                    type="date"
                    value={inst.dueDate}
                    onChange={(e) =>
                      handleInstallmentDateChange(inst.id, e.target.value)
                    }
                  />
                </FormField>
              </div>

              {installments.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() => handleRemoveInstallment(inst.id)}
                  icon={<Trash2 className="w-3.5 h-3.5" />}
                  aria-label={t.common.cancel}
                  title={t.common.cancel}
                />
              )}
            </div>
          ))}
        </div>

        {/* Add Installment & Summary */}
        <div className="flex items-center justify-between pt-1">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={handleAddInstallment}
            icon={<Plus className="w-3.5 h-3.5" />}
          >
            {t.purchases.modal.addInstallment}
          </Button>

          <div className="text-right text-xs">
            <span className="text-slate-500 mr-2">Soma parcelas:</span>
            <span
              className={`font-mono font-bold ${
                diffInstallments <= 0.05
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {CurrencyFormatter.formatCurrency(
                installmentsSum,
                currencySymbol
              )}
            </span>
            {diffInstallments > 0.05 && (
              <span className="text-[10px] text-rose-500 ml-1">
                (Dif:{' '}
                {CurrencyFormatter.formatCurrency(
                  diffInstallments,
                  currencySymbol
                )}
                )
              </span>
            )}
          </div>
        </div>
      </div>

      <VoucherUpload
        file={file}
        fileInputRef={fileInputRef}
        title={t.purchases.modal.invoiceFile}
        helper={t.purchases.modal.invoiceFileHelper}
        attachedLabel={t.purchases.modal.invoiceAttached}
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        onSelect={handlePdfUploadAndOcr}
        onRemove={() => setFile(null)}
      />
    </form>
  );
};
