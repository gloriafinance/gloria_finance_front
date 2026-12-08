import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import type { ApiCostCenter, ApiCostCenterCategory } from '../../types/gloria';
import type { UpdateCostCenterInput } from '../../hooks/useFinancialRecordsApiQueries';
import { useTranslation } from '../../i18n/useTranslation';
import {
  DEFAULT_COST_CENTER_CATEGORY,
  getCostCenterCategoryOptions,
  normalizeCostCenterCategory,
} from '../../i18n/costCenterCategories';
import { Button, FormField, Input, Modal, Select, Switch, Textarea } from '../ui';

interface CostCenterEditModalProps {
  center: ApiCostCenter;
  isSaving: boolean;
  onClose: () => void;
  onSave: (input: UpdateCostCenterInput) => Promise<unknown>;
}

interface CostCenterEditForm {
  name: string;
  description: string;
  responsibleName: string;
  email: string;
  phone: string;
  category: ApiCostCenterCategory;
  active: boolean;
}

export const CostCenterEditModal: React.FC<CostCenterEditModalProps> = ({
  center,
  isSaving,
  onClose,
  onSave,
}) => {
  const { t } = useTranslation();
  const text = t.financialConfiguration;
  const normalizedCategory = normalizeCostCenterCategory(center.category);
  const hasLegacyCategory = Boolean(center.category) && !normalizedCategory;

  const [form, setForm] = useState<CostCenterEditForm>(() => ({
    name: center.name || '',
    description: center.description || '',
    responsibleName: center.responsible?.name || '',
    email: center.responsible?.email || '',
    phone: center.responsible?.phone || '',
    category: normalizedCategory ?? DEFAULT_COST_CENTER_CATEGORY,
    active: center.active,
  }));
  const [formError, setFormError] = useState('');

  const updateField = <K extends keyof CostCenterEditForm>(
    field: K,
    value: CostCenterEditForm[K]
  ) => setForm((current) => ({ ...current, [field]: value }));

  const categories = getCostCenterCategoryOptions(text);
  const selectedCategory = categories.find((category) => category.code === form.category);
  const categoryOptions = categories.map(({ code, label }) => ({ value: code, label }));

  const handleClose = () => {
    if (!isSaving) onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    try {
      await onSave({
        costCenterId: center.costCenterId,
        active: form.active,
        name: form.name.trim(),
        description: form.description.trim(),
        responsible: {
          ...(center.responsible?.memberId
            ? { memberId: center.responsible.memberId }
            : {}),
          name: form.responsibleName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        category: form.category,
      });
      onClose();
    } catch (error) {
      setFormError(
        error instanceof Error && error.message && error.message !== 'AUTH_REQUIRED'
          ? error.message
          : text.costCenterUpdateError
      );
    }
  };

  return (
    <Modal isOpen onClose={handleClose} size="lg">
      <Modal.Header
        title={text.costCenterEditTitle}
        subtitle={text.costCenterEditSubtitle}
        icon={<Building2 className="h-5 w-5" />}
        onClose={handleClose}
      />
      <Modal.Body>
        <form id="cost-center-edit-form" onSubmit={handleSubmit} className="space-y-4">
          <FormField label={text.costCenterName} required>
            <Input
              required
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              disabled={isSaving}
            />
          </FormField>

          <FormField label={text.costCenterDescription}>
            <Textarea
              value={form.description}
              onChange={(event) => updateField('description', event.target.value)}
              disabled={isSaving}
            />
          </FormField>

          <FormField label={text.costCenterCategoryLabel} required>
            <Select
              value={form.category}
              onChange={(event) =>
                updateField('category', event.target.value as ApiCostCenterCategory)
              }
              options={categoryOptions}
              disabled={isSaving}
            />
          </FormField>
          {hasLegacyCategory && (
            <p className="-mt-2 text-xs font-medium text-amber-600 dark:text-amber-400">
              {text.costCenterLegacyCategoryHint}
            </p>
          )}
          {selectedCategory && (
            <p className="-mt-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold">{text.costCenterCategoryExampleLabel}:</span>{' '}
              {selectedCategory.examples}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label={text.costCenterResponsibleName}>
              <Input
                value={form.responsibleName}
                onChange={(event) => updateField('responsibleName', event.target.value)}
                disabled={isSaving}
              />
            </FormField>
            <FormField label={text.costCenterPhone}>
              <Input
                type="tel"
                value={form.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                disabled={isSaving}
              />
            </FormField>
          </div>

          <FormField label={text.costCenterEmail}>
            <Input
              type="email"
              value={form.email}
              onChange={(event) => updateField('email', event.target.value)}
              disabled={isSaving}
            />
          </FormField>

          <Switch
            id="cost-center-active"
            checked={form.active}
            onChange={(active) => updateField('active', active)}
            label={form.active ? text.costCenterActive : text.costCenterInactive}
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
        <Button variant="outline" size="md" onClick={handleClose} disabled={isSaving}>
          {t.common.cancel}
        </Button>
        <Button
          variant="primary"
          size="md"
          type="submit"
          form="cost-center-edit-form"
          isLoading={isSaving}
        >
          {t.common.save}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
