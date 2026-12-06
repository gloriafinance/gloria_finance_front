import {
  AlertCircle,
  Building2,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Layers,
  Loader2,
  X,
} from "lucide-react";
import React, { useMemo, useState } from "react";
import { useMountEffect } from "../hooks/use-mount-effect";
import { useTranslation } from "../i18n/useTranslation";
import {
  CurrencyFormatter,
  cleanCurrency,
  formatAmountInputMask,
  isFiatCurrency,
} from "../lib/formatters";
import {
  INITIAL_CONCEPTS,
  INITIAL_COST_CENTERS,
} from "../services/gloriaStore";
import {
  BankAccount,
  ChurchTenant,
  CostCenter,
  FinancialConcept,
  FinancialRecord,
} from "../types/gloria";
import { VoucherUpload } from "./common/VoucherUpload";
import { FinancialConceptSelect } from "./common/FinancialConceptSelect";
import { Modal, FormField, Input, Select, Button } from "./ui";

export interface CreateRecordSubmitPayload extends Omit<
  FinancialRecord,
  "id" | "status"
> {
  rawFile?: File | null;
  status?: string;
}

interface AddRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  accounts: BankAccount[];
  church: ChurchTenant;
  concepts?: FinancialConcept[];
  costCenters?: CostCenter[];
  onSave: (record: CreateRecordSubmitPayload) => Promise<any> | void;
}

export const AddRecordModal: React.FC<AddRecordModalProps> = ({
  isOpen,
  onClose,
  accounts,
  church,
  concepts: propConcepts,
  costCenters: propCostCenters,
  onSave,
}) => {
  const { t, currentLang } = useTranslation();

  // Keep CurrencyFormatter in sync with active locale
  CurrencyFormatter.updateLocale(currentLang);

  // 1. Concepts list: exclude PURCHASE concepts matching Gloria Finance (gloria_finance_front)
  const availableConcepts = useMemo(() => {
    const list =
      propConcepts && propConcepts.length > 0 ? propConcepts : INITIAL_CONCEPTS;
    return list.filter((c) => c.type !== "PURCHASE" && c.active !== false);
  }, [propConcepts]);

  // 2. Cost Centers list
  const costCenters = useMemo(() => {
    return propCostCenters && propCostCenters.length > 0
      ? propCostCenters
      : INITIAL_COST_CENTERS;
  }, [propCostCenters]);

  // 3. Availability Accounts list: exclude INVESTMENT accounts matching Gloria Finance
  const validAccounts = useMemo(() => {
    return accounts.filter((a) => {
      const accType = (a.accountType || "").toUpperCase();
      return accType !== "INVESTMENT";
    });
  }, [accounts]);

  // Form state matching FormFinanceRecord (gloria_finance_front: form_finance_record_state.dart)
  const [date, setDate] = useState<string>(() =>
    new Date().toISOString().slice(0, 10),
  );
  const [financialConceptId, setFinancialConceptId] = useState<string>("");
  const [costCenterId, setCostCenterId] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [availabilityAccountId, setAvailabilityAccountId] =
    useState<string>("");

  // Dynamic currency symbol initialized from church session
  const [symbolFormatMoney, setSymbolFormatMoney] = useState<string>(() => {
    return church.currency || church.symbolFormatMoney || "R$";
  });

  // Amount state
  const [amountInput, setAmountInput] = useState<string>("");
  const [rawAmount, setRawAmount] = useState<number>(0);

  // Voucher File state (only active when availability account is BANK)
  const [file, setFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState<boolean>(false);

  // UI state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);


  // One-time initialization on mount
  useMountEffect(() => {
    const initialSym = church.currency || church.symbolFormatMoney || "R$";
    setSymbolFormatMoney(initialSym);
  });

  // Derived: Selected Concept object
  const selectedConcept = useMemo(() => {
    return availableConcepts.find((c) => c.id === financialConceptId) || null;
  }, [availableConcepts, financialConceptId]);

  // Concept Type: INCOME or OUTGO
  const conceptType = selectedConcept?.type || "INCOME";
  const isOutgo = conceptType === "OUTGO";

  // Derived: Selected Availability Account object
  const selectedAccount = useMemo(() => {
    return validAccounts.find((a) => a.id === availabilityAccountId) || null;
  }, [validAccounts, availabilityAccountId]);

  // Derived: isMovementBank (Strictly check if selected account type is BANK)
  const isMovementBank = useMemo(() => {
    if (!selectedAccount) return false;
    const accType = (selectedAccount.accountType || "").toUpperCase();
    if (accType === "BANK") return true;
    if (accType === "CASH" || accType === "WALLET" || accType === "INVESTMENT")
      return false;

    // Fallback based on name/bank
    const nameStr = (selectedAccount.name || "").toLowerCase();
    const bankStr = (selectedAccount.bank || "").toLowerCase();
    return (
      bankStr.includes("banco") ||
      nameStr.includes("banco") ||
      nameStr.includes("bank") ||
      bankStr.includes("santander") ||
      bankStr.includes("itau") ||
      bankStr.includes("bradesco") ||
      bankStr.includes("brasil")
    );
  }, [selectedAccount]);

  // Handler: When user selects a financial concept
  const handleConceptChange = (conceptId: string) => {
    setFinancialConceptId(conceptId);
    setValidationError(null);
    const found = availableConcepts.find((c) => c.id === conceptId);
    if (found) {
      setDescription(found.description || found.name);
      if (found.type !== "OUTGO") {
        setCostCenterId("");
      }
    } else {
      setDescription("");
      setCostCenterId("");
    }
  };

  // Handler: When user selects an availability account
  const handleAccountChange = (accId: string) => {
    setAvailabilityAccountId(accId);
    setValidationError(null);
    const found = validAccounts.find((a) => a.id === accId);
    if (found) {
      // Dynamically update currency symbol from the selected account
      if (found.symbol && found.symbol !== symbolFormatMoney) {
        setSymbolFormatMoney(found.symbol);
        // Recalculate formatted input matching precision of new symbol
        if (amountInput) {
          const digits = amountInput.replace(/\D/g, "");
          const reformatted = CurrencyFormatter.formatInput(digits, found.symbol);
          setAmountInput(reformatted);
          setRawAmount(CurrencyFormatter.cleanCurrency(reformatted));
        }
      }

      // Check if account is not BANK: clear attached voucher file
      const isBank = (found.accountType || "").toUpperCase() === "BANK";
      if (!isBank) {
        setFile(null);
        setFilePreviewUrl(null);
      }
    }
  };

  // Handler: Amount input typing with dynamic format masking matching Dart getInputFormatters
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    const digitsOnly = rawVal.replace(/\D/g, "");
    if (!digitsOnly) {
      setAmountInput("");
      setRawAmount(0);
      return;
    }
    const masked = CurrencyFormatter.formatInput(digitsOnly, symbolFormatMoney);
    const numeric = CurrencyFormatter.cleanCurrency(masked);
    setAmountInput(masked);
    setRawAmount(numeric);
    setValidationError(null);
  };

  // File selection handlers
  const handleFileSelected = (selectedFile: File) => {
    // Validate file size (10 MB max)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setValidationError(t.addRecord.errFileSize);
      return;
    }

    // Validate extension
    const ext = selectedFile.name.split(".").pop()?.toLowerCase();
    const validExts = ["jpg", "jpeg", "png", "webp", "pdf"];
    if (!ext || !validExts.includes(ext)) {
      setValidationError(t.addRecord.errFileType);
      return;
    }

    setFile(selectedFile);
    setValidationError(null);

    // Create object URL for preview
    if (selectedFile.type.startsWith("image/")) {
      const url = URL.createObjectURL(selectedFile);
      setFilePreviewUrl(url);
    } else {
      setFilePreviewUrl(null);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setFilePreviewUrl(null);
  };

  // Reset form to initial state
  const resetForm = () => {
    setDate(new Date().toISOString().slice(0, 10));
    setFinancialConceptId("");
    setCostCenterId("");
    setDescription("");
    setAvailabilityAccountId("");
    setAmountInput("");
    setRawAmount(0);
    setFile(null);
    setFilePreviewUrl(null);
    setValidationError(null);
    setSuccessMessage(null);
    setIsSubmitting(false);
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // 1. Validation matching FormFinancialRecordValidator (gloria_finance_front)
    if (!date) {
      setValidationError(t.addRecord.errDateRequired);
      return;
    }

    if (!financialConceptId) {
      setValidationError(t.addRecord.errConceptRequired);
      return;
    }

    if (!availabilityAccountId) {
      setValidationError(t.addRecord.errAccountRequired);
      return;
    }

    if (rawAmount <= 0) {
      setValidationError(t.addRecord.errAmountPositive);
      return;
    }

    if (!description.trim()) {
      setValidationError(t.addRecord.errDescriptionRequired);
      return;
    }

    try {
      setIsSubmitting(true);
      const payload: CreateRecordSubmitPayload = {
        type: isOutgo ? "expense" : "income",
        concept: description.trim(),
        category: isOutgo ? "operational" : "tithes",
        amount: rawAmount,
        date: date,
        accountId: availabilityAccountId,
        costCenterId: isOutgo && costCenterId ? costCenterId : undefined,
        financialConceptId: financialConceptId,
        paymentMethod: isMovementBank ? "transfer" : "cash",
        hasAttachment: Boolean(file),
        rawFile: file,
        status: "CLEARED",
      };

      await onSave(payload);
      setSuccessMessage(t.addRecord.successCreated);
      setTimeout(() => {
        resetForm();
        onClose();
      }, 700);
    } catch (err: any) {
      console.error("[AddRecordModal] Error saving record:", err);
      const errMsg = err?.message || t.addRecord.errGenericSave;
      setValidationError(errMsg);
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={() => {
          resetForm();
          onClose();
        }}
        size="lg"
      >
        <Modal.Header
          title={t.addRecord.title}
          subtitle={church.name || "Gloria Finance ERP"}
          icon={<FileSpreadsheet className="w-5 h-5" />}
          onClose={() => {
            resetForm();
            onClose();
          }}
        />

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <Modal.Body className="space-y-4">
            {/* Feedback Banners */}
            {validationError && (
              <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 flex items-start gap-2.5 text-rose-700 dark:text-rose-300 animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="font-medium text-xs">{validationError}</span>
              </div>
            )}

            {successMessage && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 flex items-center gap-2.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="font-semibold text-xs">{successMessage}</span>
              </div>
            )}

            {/* Row 1: Date & Concept */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label={t.addRecord.date} required>
                <Input
                  type="date"
                  required
                  leftIcon={<Calendar className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setValidationError(null);
                  }}
                />
              </FormField>

              <FormField label={t.addRecord.concept} required>
                <FinancialConceptSelect
                  required
                  concepts={availableConcepts}
                  value={financialConceptId}
                  onChange={handleConceptChange}
                  placeholder={t.addRecord.conceptPlaceholder}
                  excludeTypes={["PURCHASE"]}
                />
              </FormField>
            </div>

            {/* Row 2: Cost Center (Visible ONLY when selected concept type is OUTGO) */}
            {isOutgo && (
              <div className="animate-fade-in">
                <FormField label={t.addRecord.costCenter}>
                  <Select
                    leftIcon={<Building2 className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />}
                    value={costCenterId}
                    onChange={(e) => setCostCenterId(e.target.value)}
                  >
                    <option value="">{t.addRecord.selectCostCenter}</option>
                    {costCenters.map((cc) => (
                      <option key={cc.id} value={cc.id}>
                        {cc.name} {cc.code ? `(${cc.code})` : ""}
                      </option>
                    ))}
                  </Select>
                </FormField>
              </div>
            )}

            {/* Row 3: Description */}
            <FormField label={t.addRecord.description} required>
              <Input
                type="text"
                required
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  setValidationError(null);
                }}
                placeholder={t.addRecord.descriptionPlaceholder}
              />
            </FormField>

            {/* Row 4: Availability Account & Amount */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label={t.addRecord.account}
                required
                tooltip={selectedAccount?.accountType || "BANK"}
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
                      {a.name}
                    </option>
                  ))}
                </Select>
              </FormField>

              <FormField label={t.addRecord.amount} required tooltip={symbolFormatMoney}>
                <Input
                  type="text"
                  required
                  inputMode="numeric"
                  value={amountInput}
                  onChange={handleAmountChange}
                  placeholder={CurrencyFormatter.getPlaceholder(symbolFormatMoney)}
                  leftIcon={
                    <span className="font-bold font-mono text-xs text-[#462371] dark:text-purple-400">
                      {symbolFormatMoney}
                    </span>
                  }
                  className="font-mono font-bold text-right"
                />
              </FormField>
            </div>

            {/* Voucher upload */}
            {isMovementBank && (
              <VoucherUpload
                file={file}
                onSelect={handleFileSelected}
                onRemove={handleRemoveFile}
                onPreview={filePreviewUrl ? () => setIsPreviewModalOpen(true) : undefined}
              />
            )}
          </Modal.Body>

          <Modal.Footer>
            <Button
              type="button"
              variant="outline"
              size="md"
              disabled={isSubmitting}
              onClick={() => {
                resetForm();
                onClose();
              }}
            >
              {t.common.cancel}
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isSubmitting}
            >
              {t.addRecord.save}
            </Button>
          </Modal.Footer>
        </form>
      </Modal>

      {/* Comprobante Preview Modal */}
      <Modal
        isOpen={Boolean(isPreviewModalOpen && filePreviewUrl)}
        onClose={() => setIsPreviewModalOpen(false)}
        size="lg"
        zIndex="z-60"
        title={t.addRecord.voucherPreview}
        subtitle={file?.name}
        icon={<FileText className="w-5 h-5" />}
        footer={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsPreviewModalOpen(false)}
          >
            {t.common.close}
          </Button>
        }
      >
        <div className="p-2 overflow-auto flex items-center justify-center bg-slate-100 dark:bg-slate-950 min-h-[300px] rounded-xl">
          <img
            src={filePreviewUrl || ''}
            alt="Comprovante"
            className="max-h-[70vh] object-contain rounded-lg shadow-md"
          />
        </div>
      </Modal>
    </>
  );
};
