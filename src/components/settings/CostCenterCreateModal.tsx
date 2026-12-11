import React, { useState } from 'react';
import { AlertTriangle, Building2, Tag, UserRound } from 'lucide-react';
import type { ApiCostCenterCategory } from '../../types/gloria';
import type { CreateCostCenterInput } from '../../hooks/useFinancialRecordsApiQueries';
import { useTranslation } from '../../i18n/useTranslation';
import {
  DEFAULT_COST_CENTER_CATEGORY,
  getCostCenterCategoryOptions,
} from '../../i18n/costCenterCategories';
import { useChurchMembersQuery } from '../../hooks/useMemberApiQueries';
import {
  Button,
  FormField,
  Input,
  Modal,
  SearchableSelect,
  Switch,
  Textarea,
} from '../ui';

interface CostCenterCreateModalProps {
  existingCodes: string[];
  isSaving: boolean;
  onClose: () => void;
  onSave: (input: CreateCostCenterInput) => Promise<unknown>;
}

interface CostCenterCreateForm {
  costCenterId: string;
  name: string;
  description: string;
  category: ApiCostCenterCategory;
  responsibleMemberId: string;
  active: boolean;
}

const INITIAL_FORM: CostCenterCreateForm = {
  costCenterId: '',
  name: '',
  description: '',
  category: DEFAULT_COST_CENTER_CATEGORY,
  responsibleMemberId: '',
  active: true,
};

export const CostCenterCreateModal: React.FC<CostCenterCreateModalProps> = ({
  existingCodes,
  isSaving,
  onClose,
  onSave,
}) => {
  const { t } = useTranslation();
  const text = t.financialConfiguration;
  const [form, setForm] = useState<CostCenterCreateForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');

  const {
    data: members = [],
    isLoading: isMembersLoading,
    isError: isMembersError,
    isFetching: isMembersFetching,
    refetch: refetchMembers,
  } = useChurchMembersQuery(true);

  const memberOptions = members.map((member) => ({
    value: member.memberId,
    label: member.name,
    sublabel: member.dni || member.email || undefined,
    keywords: [member.name, member.dni, member.email].filter(Boolean).join(' '),
  }));

  const categories = getCostCenterCategoryOptions(text);
  const selectedCategory = categories.find(
    (category) => category.code === form.category
  );
  const categoryOptions = categories.map(({ code, label }) => ({
    value: code,
    label,
  }));

  const clearError = (field: string) => {
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const updateField = <K extends keyof CostCenterCreateForm>(
    field: K,
    value: CostCenterCreateForm[K]
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
    clearError(field);
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    const code = form.costCenterId.trim();

    if (!code) {
      next.costCenterId = text.costCenterCodeRequired;
    } else if (
      existingCodes.some(
        (existing) => existing.trim().toLowerCase() === code.toLowerCase()
      )
    ) {
      next.costCenterId = text.costCenterCodeDuplicate;
    }

    if (!form.name.trim()) next.name = text.costCenterNameRequired;
    if (!form.responsibleMemberId && !isMembersError) {
      next.responsibleMemberId = text.costCenterResponsibleRequired;
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleClose = () => {
    if (!isSaving) onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    if (isMembersError) {
      setFormError(text.costCenterMembersErrorDescription);
      return;
    }
    if (!validate()) return;

    try {
      await onSave({
        costCenterId: form.costCenterId.trim(),
        active: form.active,
        name: form.name.trim(),
        description: form.description.trim() || undefined,
        responsibleMemberId: form.responsibleMemberId,
        category: form.category,
      });
      onClose();
    } catch (error) {
      setFormError(
        error instanceof Error && error.message && error.message !== 'AUTH_REQUIRED'
          ? error.message
          : text.costCenterCreateError
      );
    }
  };

  return (
    <Modal isOpen onClose={handleClose} size="lg" closeOnEsc={!isSaving}>
      <Modal.Header
        title={text.costCenterCreateTitle}
        subtitle={text.costCenterCreateSubtitle}
        icon={<Building2 className="h-5 w-5" />}
        onClose={handleClose}
      />
      <Modal.Body>
        <form
          id="cost-center-create-form"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4"
        >
          {formError && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-[11px] text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              label={text.costCenterCode}
              htmlFor="cost-center-code"
              required
              error={errors.costCenterId}
              hint={text.costCenterCodeHint}
            >
              <Input
                id="cost-center-code"
                required
                value={form.costCenterId}
                onChange={(event) =>
                  updateField('costCenterId', event.target.value)
                }
                placeholder={text.costCenterCodePlaceholder}
                leftIcon={<Tag className="h-4 w-4" />}
                hasError={Boolean(errors.costCenterId)}
                disabled={isSaving}
              />
            </FormField>

            <FormField
              label={text.costCenterName}
              htmlFor="cost-center-name"
              required
              error={errors.name}
            >
              <Input
                id="cost-center-name"
                required
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
                placeholder={text.costCenterNamePlaceholder}
                hasError={Boolean(errors.name)}
                disabled={isSaving}
              />
            </FormField>
          </div>

          <FormField label={text.costCenterDescription}>
            <Textarea
              value={form.description}
              onChange={(event) =>
                updateField('description', event.target.value)
              }
              disabled={isSaving}
              rows={3}
            />
          </FormField>

          <FormField
            label={text.costCenterCategoryLabel}
            htmlFor="cost-center-create-category"
            required
          >
            <SearchableSelect
              id="cost-center-create-category"
              ariaLabel={text.costCenterCategoryLabel}
              value={form.category}
              onChange={(value) =>
                updateField('category', value as ApiCostCenterCategory)
              }
              options={categoryOptions}
              disabled={isSaving}
              searchable={false}
              clearable={false}
            />
          </FormField>
          {selectedCategory && (
            <p className="-mt-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold">
                {text.costCenterCategoryExampleLabel}:
              </span>{' '}
              {selectedCategory.examples}
            </p>
          )}

          <FormField
            label={text.costCenterResponsibleMember}
            required
            error={errors.responsibleMemberId}
          >
            <SearchableSelect
              options={memberOptions}
              value={form.responsibleMemberId}
              onChange={(value) => updateField('responsibleMemberId', value)}
              placeholder={text.costCenterResponsiblePlaceholder}
              searchPlaceholder={t.common.search}
              emptyText={
                isMembersError
                  ? text.costCenterMembersErrorTitle
                  : text.costCenterNoMembers
              }
              loadingText={text.costCenterLoadingMembers}
              isLoading={isMembersLoading}
              hasError={Boolean(errors.responsibleMemberId) || isMembersError}
              disabled={isSaving || isMembersError}
              leftIcon={<UserRound className="h-4 w-4" />}
            />
          </FormField>

          {isMembersError && (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-[11px] text-rose-700 sm:flex-row sm:items-start dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <p className="font-semibold">
                  {text.costCenterMembersErrorTitle}
                </p>
                <p>{text.costCenterMembersErrorDescription}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void refetchMembers()}
                isLoading={isMembersFetching}
                disabled={isSaving}
                className="shrink-0 self-start"
              >
                {text.costCenterMembersRetry}
              </Button>
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40">
            <Switch
              id="cost-center-create-active"
              checked={form.active}
              onChange={(active) => updateField('active', active)}
              label={form.active ? text.costCenterActive : text.costCenterInactive}
              disabled={isSaving}
            />
          </div>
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
          form="cost-center-create-form"
          isLoading={isSaving}
          disabled={isMembersError}
        >
          {text.costCenterCreateAction}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
