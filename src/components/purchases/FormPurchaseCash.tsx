import { VoucherUpload } from '../common/VoucherUpload';
import React, { useState, useRef, useMemo } from 'react';
import {
  Calendar,
  Building2,
  Layers,
  FileText,
  CheckCircle2,
  Sparkles,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { CurrencyFormatter } from '../../lib/formatters';
import { FinancialConceptSelect } from '../common/FinancialConceptSelect';
import { PurchaseItemsEditor, EditablePurchaseItem } from './PurchaseItemsEditor';
import {
  CostCenter,
  BankAccount,
  FinancialConcept,
} from '../../types/gloria';
import { SaveCashPurchaseInput } from '../../services/purchaseApiService';
import { useReadPurchasePdfMutation } from '../../hooks/usePurchaseApiQueries';
import { FormField, Input, Select, Button } from '../ui';

interface FormPurchaseCashProps {
  id?: string;
  costCenters: CostCenter[];
  accounts: BankAccount[];
  concepts: FinancialConcept[];
  currencySymbol?: string;
  isSubmitting: boolean;
  onSubmit: (payload: SaveCashPurchaseInput) => Promise<void>;
  onCancel?: () => void;
}

export const FormPurchaseCash: React.FC<FormPurchaseCashProps> = ({
  id = 'form-purchase-cash',
  costCenters,
  accounts,
  concepts,
  currencySymbol: initialCurrencySymbol = 'R$',
  isSubmitting,
  onSubmit,
  onCancel,
}) => {
  const { t, currentLang } = useTranslation();
  CurrencyFormatter.updateLocale(currentLang);

  const [financialConceptId, setFinancialConceptId] = useState('');
  const [costCenterId, setCostCenterId] = useState('');
  const [availabilityAccountId, setAvailabilityAccountId] = useState('');
  const [activeCurrencySymbol, setActiveCurrencySymbol] = useState(
    initialCurrencySymbol || 'R$'
  );

  const [purchaseDate, setPurchaseDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [description, setDescription] = useState('');
  const [taxInput, setTaxInput] = useState('');
  const [tax, setTax] = useState(0);
  const [totalInput, setTotalInput] = useState('');
  const [total, setTotal] = useState(0);
  const [items, setItems] = useState<EditablePurchaseItem[]>([]);
  const [file, setFile] = useState<File | null>(null);

  const [validationError, setValidationError] = useState<string | null>(null);
  const [ocrSuccessMsg, setOcrSuccessMsg] = useState<string | null>(null);
  const [isReadingPdf, setIsReadingPdf] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const ocrMutation = useReadPurchasePdfMutation();

  // 3. Availability Accounts list: exclude INVESTMENT accounts matching Gloria Finance
  const validAccounts = useMemo(() => {
    return accounts.filter((a) => {
      const accType = (a.accountType || '').toUpperCase();
      return accType !== 'INVESTMENT';
    });
  }, [accounts]);

  // Handle Account Change: updates currency symbol dynamically like AddRecordModal
  const handleAccountChange = (id: string) => {
    setAvailabilityAccountId(id);
    const found = validAccounts.find((a) => a.id === id);
    if (found && found.symbol) {
      setActiveCurrencySymbol(found.symbol);
    }
  };

  // Handle Tax input mask
  const handleTaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    const digits = rawVal.replace(/\D/g, '');
    if (!digits) {
      setTaxInput('');
      setTax(0);
      const itemsSum = Number(
        items.reduce((acc, item) => acc + (Number(item.total) || 0), 0).toFixed(2)
      );
      setTotal(itemsSum);
      if (itemsSum > 0) {
        const d = Math.round(itemsSum * 100).toString();
        setTotalInput(CurrencyFormatter.formatInput(d, activeCurrencySymbol));
      } else {
        setTotalInput('');
      }
      return;
    }
    const masked = CurrencyFormatter.formatInput(digits, activeCurrencySymbol);
    const numTax = CurrencyFormatter.cleanCurrency(masked, activeCurrencySymbol);
    setTaxInput(masked);
    setTax(numTax);

    const itemsSum = Number(
      items.reduce((acc, item) => acc + (Number(item.total) || 0), 0).toFixed(2)
    );
    const calculatedTotal = Number((itemsSum + numTax).toFixed(2));
    setTotal(calculatedTotal);
    if (calculatedTotal > 0) {
      const d = Math.round(calculatedTotal * 100).toString();
      setTotalInput(CurrencyFormatter.formatInput(d, activeCurrencySymbol));
    }
  };

  // Handle Total input mask
  const handleTotalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    const digits = rawVal.replace(/\D/g, '');
    if (!digits) {
      setTotalInput('');
      setTotal(0);
      return;
    }
    const masked = CurrencyFormatter.formatInput(digits, activeCurrencySymbol);
    const numTotal = CurrencyFormatter.cleanCurrency(masked, activeCurrencySymbol);
    setTotalInput(masked);
    setTotal(numTotal);
    setValidationError(null);
  };

  // When items change: recalculate total deterministically without broken string replacement
  const handleItemsChange = (newItems: EditablePurchaseItem[]) => {
    setItems(newItems);
    const itemsSum = Number(
      newItems.reduce((acc, item) => acc + (Number(item.total) || 0), 0).toFixed(2)
    );
    const calculatedTotal = Number((itemsSum + (Number(tax) || 0)).toFixed(2));
    setTotal(calculatedTotal);
    if (calculatedTotal > 0) {
      const digits = Math.round(calculatedTotal * 100).toString();
      setTotalInput(CurrencyFormatter.formatInput(digits, activeCurrencySymbol));
    } else {
      setTotalInput('');
    }
    setValidationError(null);
  };

  // File selection & OCR reading
  const handleFileChange = async (selectedFile: File) => {
    if (selectedFile.size > 10 * 1024 * 1024) {
      setValidationError(t.addRecord.errFileSize);
      return;
    }

    const ext = selectedFile.name.split('.').pop()?.toLowerCase();
    const validExts = ['pdf', 'jpg', 'jpeg', 'png', 'webp'];
    if (!ext || !validExts.includes(ext)) {
      setValidationError(t.addRecord.errFileType);
      return;
    }

    setFile(selectedFile);
    setValidationError(null);
    setOcrSuccessMsg(null);

    // If PDF, automatically invoke OCR parser
    if (ext === 'pdf') {
      try {
        setIsReadingPdf(true);
        const ocrData = await ocrMutation.mutateAsync(selectedFile);
        setIsReadingPdf(false);

        if (ocrData) {
          if (ocrData.description && !description) {
            setDescription(ocrData.description);
          }
          if (ocrData.purchaseDate) {
            setPurchaseDate(ocrData.purchaseDate.slice(0, 10));
          }
          if (ocrData.total) {
            setTotal(ocrData.total);
            const digits = Math.round(ocrData.total * 100).toString();
            setTotalInput(CurrencyFormatter.formatInput(digits, activeCurrencySymbol));
          }
          if (ocrData.tax !== undefined) {
            setTax(ocrData.tax);
            const digits = Math.round(ocrData.tax * 100).toString();
            setTaxInput(CurrencyFormatter.formatInput(digits, activeCurrencySymbol));
          }
          if (Array.isArray(ocrData.items) && ocrData.items.length > 0) {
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
      } catch (err) {
        setIsReadingPdf(false);
        console.warn('[FormPurchaseCash] OCR read warning:', err);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!financialConceptId) {
      setValidationError(t.purchases.modal.errConcept);
      return;
    }
    if (!costCenterId) {
      setValidationError(t.purchases.modal.errCostCenter);
      return;
    }
    if (!availabilityAccountId) {
      setValidationError(t.purchases.modal.errAccount);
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

    const payload: SaveCashPurchaseInput = {
      financialConceptId,
      costCenterId,
      availabilityAccountId,
      purchaseDate,
      description: description.trim(),
      total,
      tax,
      file,
      items: items.map((it) => ({
        name: it.name,
        price: it.price,
        quantity: it.quantity,
        total: it.total,
      })),
    };

    try {
      await onSubmit(payload);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Error al registrar la compra';
      setValidationError(message);
    }
  };

  return (
    <form id={id} onSubmit={handleSubmit} className="space-y-5 text-xs text-slate-700 dark:text-slate-300 font-sans">
      {/* Feedback Alerts */}
      {validationError && (
        <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 flex items-start gap-2.5 text-rose-700 dark:text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span className="font-medium">{validationError}</span>
        </div>
      )}

      {ocrSuccessMsg && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 flex items-center gap-2.5 text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span className="font-semibold">{ocrSuccessMsg}</span>
        </div>
      )}

      {/* OCR Banner */}
      <div className="p-3.5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200/80 dark:border-purple-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#462371] text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-300">
            {t.purchases.modal.ocrNotice}
          </p>
        </div>
        <Button
          type="button"
          variant="primary"
          size="xs"
          onClick={() => fileInputRef.current?.click()}
          disabled={isReadingPdf}
          isLoading={isReadingPdf}
          icon={isReadingPdf ? undefined : <FileText className="w-3.5 h-3.5" />}
        >
          {isReadingPdf ? t.purchases.modal.ocrReading : t.purchases.modal.ocrButton}
        </Button>
      </div>

      {/* Row 1: Concept & Cost Center */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />
            <span>{t.purchases.modal.financialConcept}</span>
            <span className="text-rose-500">*</span>
          </label>
          <FinancialConceptSelect
            required
            concepts={concepts}
            value={financialConceptId}
            onChange={(id) => {
              setFinancialConceptId(id);
              const found = concepts.find((c) => c.id === id);
              if (found && !description) {
                setDescription(found.description || found.name);
              }
            }}
            placeholder={t.conceptSelect.selectPlaceholder}
            filterType="PURCHASE"
          />
        </div>

        <FormField
          label={t.purchases.modal.costCenter}
          required
        >
          <Select
            required
            leftIcon={<Building2 className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />}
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
      </div>

      {/* Row 2: Account & Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label={t.purchases.modal.availabilityAccount}
          required
          hint={activeCurrencySymbol}
        >
          <Select
            required
            leftIcon={<Building2 className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />}
            value={availabilityAccountId}
            onChange={(e) => handleAccountChange(e.target.value)}
          >
            <option value="">{t.addRecord.selectAccount}</option>
            {validAccounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.symbol || activeCurrencySymbol})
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
            required
            leftIcon={<Calendar className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />}
            value={purchaseDate}
            onChange={(e) => setPurchaseDate(e.target.value)}
          />
        </FormField>
      </div>

      {/* Row 3: Description */}
      <FormField label={t.purchases.modal.description} required>
        <Input
          type="text"
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={t.purchases.modal.descriptionPlaceholder}
        />
      </FormField>

      {/* Items Section */}
      <PurchaseItemsEditor
        items={items}
        onChange={handleItemsChange}
        currencySymbol={activeCurrencySymbol}
      />

      {/* Row 4: Tax & Total matching AddRecordModal pattern */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
        <div>
          <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center justify-between">
            <span>{t.purchases.modal.tax}</span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
              {activeCurrencySymbol}
            </span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 font-bold font-mono text-xs">
              {activeCurrencySymbol}
            </div>
            <input
              type="text"
              inputMode="numeric"
              value={taxInput}
              onChange={handleTaxChange}
              placeholder={CurrencyFormatter.getPlaceholder(activeCurrencySymbol)}
              className="w-full pl-12 pr-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold font-mono text-slate-900 dark:text-white focus:outline-none focus:border-[#462371] text-right"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center justify-between">
            <span>
              {t.purchases.modal.total}
              <span className="text-rose-500 ml-1">*</span>
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950/60 text-[#462371] dark:text-purple-300">
              {activeCurrencySymbol}
            </span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500 font-bold font-mono text-xs">
              {activeCurrencySymbol}
            </div>
            <input
              type="text"
              required
              inputMode="numeric"
              value={totalInput}
              onChange={handleTotalChange}
              placeholder={CurrencyFormatter.getPlaceholder(activeCurrencySymbol)}
              className="w-full pl-12 pr-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold font-mono text-slate-900 dark:text-white focus:outline-none focus:border-[#462371] text-right"
            />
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
        onSelect={handleFileChange}
        onRemove={() => setFile(null)}
      />
    </form>
  );
};
