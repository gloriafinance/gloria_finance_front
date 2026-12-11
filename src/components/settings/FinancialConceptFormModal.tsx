import React, { useState } from 'react';
import { ConceptType, StatementCategory } from '../../types/gloria';
import type { FinancialConcept } from '../../types/gloria';
import type { SaveFinancialConceptInput } from '../../hooks/useFinancialRecordsApiQueries';
import { useTranslation } from '../../i18n/useTranslation';
import {
  Button,
  FormField,
  Input,
  Modal,
  SearchableSelect,
  Switch,
  Textarea,
} from '../ui';

interface FinancialConceptFormModalProps {
  concept: FinancialConcept | null;
  isOpen: boolean;
  isSaving: boolean;
  onClose: () => void;
  onSave: (input: SaveFinancialConceptInput) => Promise<unknown>;
}

interface FinancialConceptFormState {
  name: string;
  description: string;
  type: ConceptType;
  statementCategory: StatementCategory;
  active: boolean;
  affectsCashFlow: boolean;
  affectsResult: boolean;
  affectsBalance: boolean;
  isOperational: boolean;
}

export const FinancialConceptFormModal: React.FC<FinancialConceptFormModalProps> = ({
  concept,
  isOpen,
  isSaving,
  onClose,
  onSave,
}) => {
  const { t } = useTranslation();
  const text = t.financialConfiguration;
  const [form, setForm] = useState<FinancialConceptFormState>(() => ({
    name: concept?.name || '',
    description: concept?.description || '',
    type: (Object.values(ConceptType).includes(concept?.type as ConceptType)
      ? concept?.type
      : ConceptType.INCOME) as ConceptType,
    statementCategory: (concept?.statementCategory || StatementCategory.REVENUE) as StatementCategory,
    active: concept?.active ?? true,
    affectsCashFlow: concept?.affectsCashFlow ?? true,
    affectsResult: concept?.affectsResult ?? true,
    affectsBalance: concept?.affectsBalance ?? false,
    isOperational:
      concept?.isOperational ??
      ['OPEX', 'REVENUE'].includes(concept?.statementCategory || StatementCategory.REVENUE),
  }));
  const [formError, setFormError] = useState('');

  const updateField = <K extends keyof FinancialConceptFormState>(
    field: K,
    value: FinancialConceptFormState[K]
  ) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    try {
      await onSave({
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
        ...(concept ? { financialConceptId: concept.id } : {}),
      });
      onClose();
    } catch (error) {
      setFormError(
        error instanceof Error && error.message === 'CHURCH_ID_MISSING'
          ? text.missingChurch
          : error instanceof Error && error.message && error.message !== 'AUTH_REQUIRED'
          ? error.message
          : text.saveConceptError
      );
    }
  };

  const indicators = [
    {
      id: 'affectsCashFlow',
      checked: form.affectsCashFlow,
      label: text.indicatorGuide.cashFlow.title,
      description: text.indicatorGuide.cashFlow.description,
      onChange: (value: boolean) => updateField('affectsCashFlow', value),
    },
    {
      id: 'affectsResult',
      checked: form.affectsResult,
      label: text.indicatorGuide.result.title,
      description: text.indicatorGuide.result.description,
      onChange: (value: boolean) => updateField('affectsResult', value),
    },
    {
      id: 'affectsBalance',
      checked: form.affectsBalance,
      label: text.indicatorGuide.balance.title,
      description: text.indicatorGuide.balance.description,
      onChange: (value: boolean) => updateField('affectsBalance', value),
    },
    {
      id: 'isOperational',
      checked: form.isOperational,
      label: text.indicatorGuide.operational.title,
      description: text.indicatorGuide.operational.description,
      onChange: (value: boolean) => updateField('isOperational', value),
    },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <Modal.Header
        title={concept ? text.editConceptTitle : text.newConceptTitle}
        subtitle={concept ? text.editConceptSubtitle : text.newConceptSubtitle}
        onClose={onClose}
      />
      <Modal.Body>
        <form id="financial-concept-form" onSubmit={handleSubmit} className="space-y-4">
          <FormField label={text.name} required>
            <Input
              required
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder={text.namePlaceholder}
              disabled={isSaving}
            />
          </FormField>

          <FormField label={text.description} required>
            <Textarea
              required
              value={form.description}
              onChange={(event) => updateField('description', event.target.value)}
              placeholder={text.descriptionPlaceholder}
              disabled={isSaving}
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label={text.type}
              htmlFor="financial-concept-type"
              required
            >
              <SearchableSelect
                id="financial-concept-type"
                ariaLabel={text.type}
                value={form.type}
                onChange={(value) => updateField('type', value as ConceptType)}
                disabled={isSaving}
                searchable={false}
                clearable={false}
                options={[
                  { value: ConceptType.INCOME, label: text.income },
                  { value: ConceptType.OUTGO, label: text.outgo },
                  { value: ConceptType.PURCHASE, label: text.purchase },
                  { value: ConceptType.REVERSAL, label: text.reversal },
                ]}
              />
            </FormField>
            <FormField
              label={text.officialCategory}
              htmlFor="financial-concept-statement-category"
              required
            >
              <SearchableSelect
                id="financial-concept-statement-category"
                ariaLabel={text.officialCategory}
                value={form.statementCategory}
                onChange={(value) =>
                  updateField(
                    'statementCategory',
                    value as StatementCategory
                  )
                }
                disabled={isSaving}
                searchable={false}
                clearable={false}
                options={[
                  { value: StatementCategory.REVENUE, label: text.categoryRevenue },
                  { value: StatementCategory.COGS, label: text.categoryCogs },
                  { value: StatementCategory.OPEX, label: text.categoryOpex },
                  { value: StatementCategory.MINISTRY_TRANSFERS, label: text.categoryMinistryTransfers },
                  { value: StatementCategory.CAPEX, label: text.categoryCapex },
                  { value: StatementCategory.OTHER, label: text.categoryOther },
                ]}
              />
            </FormField>
          </div>

          <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {text.indicatorGuideTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {indicators.map((indicator) => (
                <Switch
                  key={indicator.id}
                  id={`financial-concept-${indicator.id}`}
                  checked={indicator.checked}
                  onChange={indicator.onChange}
                  label={indicator.label}
                  description={indicator.description}
                  disabled={isSaving}
                />
              ))}
            </div>
          </div>

          <Switch
            id="financial-concept-active"
            checked={form.active}
            onChange={(value) => updateField('active', value)}
            label={text.active}
            disabled={isSaving}
          />

          {formError && (
            <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              {formError}
            </p>
          )}
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline" size="md" onClick={onClose} disabled={isSaving}>
          {t.common.cancel}
        </Button>
        <Button
          variant="primary"
          size="md"
          type="submit"
          form="financial-concept-form"
          isLoading={isSaving}
        >
          {concept ? text.saveChanges : text.createConcept}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
