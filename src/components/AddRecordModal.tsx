import {
  AlertCircle,
  Building2,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
} from "lucide-react";
import React, { useMemo, useRef, useState } from "react";
import { useTranslation } from "../i18n/useTranslation";
import { CurrencyFormatter, isManualRecordDate, manualRecordAmountInput } from "../lib/formatters";
import type { ChurchTenant } from "../types/gloria";
import type { CreateFinancialRecordDto, CreateFinancialRecordResponse } from "../services/financialRecordsApiService";
import { VoucherUpload } from "./common/VoucherUpload";
import { FinancialConceptSelect } from "./common/FinancialConceptSelect";
import { Modal, FormField, Input, Select, Button } from "./ui";

interface AddRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  accounts: { id: string; name: string; accountType: string; symbol: string }[];
  church: ChurchTenant;
  concepts: { id: string; name: string; type: string; description?: string }[];
  costCenters: { id: string; name: string }[];
  onSave: (record: CreateFinancialRecordDto) => Promise<CreateFinancialRecordResponse>;
}

export const AddRecordModal: React.FC<AddRecordModalProps> = ({
  isOpen,
  onClose,
  accounts: validAccounts,
  church,
  concepts: availableConcepts,
  costCenters,
  onSave,
}) => {
  const { t, currentLang } = useTranslation();

  // Keep CurrencyFormatter in sync with active locale
  CurrencyFormatter.updateLocale(currentLang);

  // Form state matching FormFinanceRecord (gloria_finance_front: form_finance_record_state.dart)
  const [date, setDate] = useState<string>(() =>
    new Date().toISOString().slice(0, 10),
  );
  const [financialConceptId, setFinancialConceptId] = useState<string>("");
  const [costCenterId, setCostCenterId] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [availabilityAccountId, setAvailabilityAccountId] =
    useState<string>("");

  // Amount state
  const [amountDraft, setAmountDraft] = useState<{ formatted: string; amount: number | null; symbol: string } | null>(null);

  // Voucher File state (only active when availability account is BANK)
  const [file, setFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState<boolean>(false);

  // UI state
  const submitting = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);


  // Derived: Selected Concept object
  const selectedConcept = useMemo(() => {
    return availableConcepts.find((c) => c.id === financialConceptId) || null;
  }, [availableConcepts, financialConceptId]);

  // Concept Type: INCOME or OUTGO
  const conceptType = selectedConcept?.type;
  const isOutgo = conceptType === "OUTGO";

  // Derived: Selected Availability Account object
  const selectedAccount = useMemo(() => {
    return validAccounts.find((a) => a.id === availabilityAccountId) || null;
  }, [validAccounts, availabilityAccountId]);

  const isMovementBank = selectedAccount?.accountType === "BANK";
  const symbolFormatMoney = selectedAccount?.symbol;
  const currentAmount = amountDraft?.symbol === symbolFormatMoney ? amountDraft : null;
  const amountInput = currentAmount?.formatted ?? "";
  const rawAmount = currentAmount?.amount ?? null;
  const catalogUnavailable = validAccounts.length === 0 || availableConcepts.length === 0 ||
    (isOutgo && costCenters.length === 0);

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
    if (found?.symbol !== symbolFormatMoney) {
      setAmountDraft(null);
    }
    if (found?.accountType !== "BANK") {
      setFile(null);
      setFilePreviewUrl(null);
    }
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!symbolFormatMoney) return;
    const { formatted, amount } = manualRecordAmountInput(e.target.value, symbolFormatMoney);
    setAmountDraft({ formatted, amount, symbol: symbolFormatMoney });
    setValidationError(amount === null && formatted ? t.addRecord.errAmountPositive : null);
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
    setAmountDraft(null);
    setFile(null);
    setFilePreviewUrl(null);
    setValidationError(null);
    setSuccessMessage(null);
    submitting.current = false;
    setIsSubmitting(false);
  };

  const closeIfIdle = () => {
    if (submitting.current) return;
    resetForm();
    onClose();
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    if (catalogUnavailable || submitting.current) return;

    // 1. Validation matching FormFinancialRecordValidator (gloria_finance_front)
    if (!isManualRecordDate(date)) {
      setValidationError(t.addRecord.errDateRequired);
      return;
    }

    if (!selectedConcept) {
      setValidationError(t.addRecord.errConceptRequired);
      return;
    }

    if (!selectedAccount) {
      setValidationError(t.addRecord.errAccountRequired);
      return;
    }

    if (rawAmount === null || rawAmount <= 0) {
      setValidationError(t.addRecord.errAmountPositive);
      return;
    }

    if (isOutgo && !costCenters.some((center) => center.id === costCenterId)) {
      setValidationError(t.addRecord.errCostCenterRequired);
      return;
    }

    submitting.current = true;
    try {
      setIsSubmitting(true);
      const payload: CreateFinancialRecordDto = {
        amount: rawAmount,
        date,
        financialConceptId,
        availabilityAccountId,
        costCenterId: isOutgo ? costCenterId : undefined,
        description: description.trim() || undefined,
        file: isMovementBank ? file ?? undefined : undefined,
      };

      await onSave(payload);
      setSuccessMessage(t.addRecord.successCreated);
      setTimeout(() => {
        resetForm();
        onClose();
      }, 700);
    } catch (err: any) {
      const errMsg = err?.message === "AUTH_REQUIRED" ? t.addRecord.errGenericSave : err?.message || t.addRecord.errGenericSave;
      setValidationError(errMsg);
      submitting.current = false;
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={closeIfIdle}
        closeOnEsc={!isSubmitting}
        size="lg"
      >
        <Modal.Header
          title={t.addRecord.title}
          subtitle={church.name || "Gloria Finance ERP"}
          icon={<FileSpreadsheet className="w-5 h-5" />}
          onClose={isSubmitting ? undefined : closeIfIdle}
        />

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <Modal.Body className="space-y-4">
            {/* Feedback Banners */}
            {(validationError || catalogUnavailable) && (
              <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 flex items-start gap-2.5 text-rose-700 dark:text-rose-300 animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="font-medium text-xs">{validationError || t.addRecord.errCatalogUnavailable}</span>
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
                  autoFetch={false}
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
                <FormField label={t.addRecord.costCenter} required>
                  <Select
                    leftIcon={<Building2 className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />}
                    required
                    value={costCenterId}
                    onChange={(e) => setCostCenterId(e.target.value)}
                  >
                    <option value="">{t.addRecord.selectCostCenter}</option>
                    {costCenters.map((cc) => (
                      <option key={cc.id} value={cc.id}>
                        {cc.name}
                      </option>
                    ))}
                  </Select>
                </FormField>
              </div>
            )}

            {/* Row 3: Description */}
            <FormField label={t.addRecord.description}>
              <Input
                type="text"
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
                tooltip={selectedAccount?.accountType}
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
                  disabled={!symbolFormatMoney}
                  inputMode="numeric"
                  value={amountInput}
                  onChange={handleAmountChange}
                  placeholder={symbolFormatMoney ? CurrencyFormatter.getPlaceholder(symbolFormatMoney) : undefined}
                  leftIcon={symbolFormatMoney && (
                    <span className="font-bold font-mono text-xs text-[#462371] dark:text-purple-400">
                      {symbolFormatMoney}
                    </span>
                  )}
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
              onClick={closeIfIdle}
            >
              {t.common.cancel}
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isSubmitting}
              disabled={catalogUnavailable || rawAmount === null}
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
