import type { Translations } from './translations';

type FinancialConfigurationTranslations = Translations['financialConfiguration'];

export interface CostCenterCategoryOption {
  code: string;
  label: string;
  examples: string;
}

export function getCostCenterCategoryOptions(
  text: FinancialConfigurationTranslations
): CostCenterCategoryOption[] {
  return [
    {
      code: 'ADMINISTRATION',
      label: text.costCenterCategoryAdministration,
      examples: text.costCenterCategoryAdministrationExamples,
    },
    {
      code: 'OPERATIONS',
      label: text.costCenterCategoryOperations,
      examples: text.costCenterCategoryOperationsExamples,
    },
    {
      code: 'MINISTRIES',
      label: text.costCenterCategoryMinistries,
      examples: text.costCenterCategoryMinistriesExamples,
    },
    {
      code: 'INFRASTRUCTURE',
      label: text.costCenterCategoryInfrastructure,
      examples: text.costCenterCategoryInfrastructureExamples,
    },
    {
      code: 'MISSIONS_EVANGELISM',
      label: text.costCenterCategoryMissionsEvangelism,
      examples: text.costCenterCategoryMissionsEvangelismExamples,
    },
    {
      code: 'SOCIAL_ACTION',
      label: text.costCenterCategorySocialAction,
      examples: text.costCenterCategorySocialActionExamples,
    },
    {
      code: 'EVENTS',
      label: text.costCenterCategoryEvents,
      examples: text.costCenterCategoryEventsExamples,
    },
    {
      code: 'ESPECIAL_PROJECT',
      label: text.costCenterCategorySpecialProjects,
      examples: text.costCenterCategorySpecialProjectsExamples,
    },
    {
      code: 'COMMUNICATION_TECHNOLOGY',
      label: text.costCenterCategoryCommunicationTechnology,
      examples: text.costCenterCategoryCommunicationTechnologyExamples,
    },
  ];
}

export function parseCostCenterCategory(
  category: string | undefined,
  text: FinancialConfigurationTranslations
): string | undefined {
  if (!category) return category;

  const localizedCategory = getCostCenterCategoryOptions(text)
    .find((option) => option.code === category);

  return localizedCategory?.label ?? category;
}
