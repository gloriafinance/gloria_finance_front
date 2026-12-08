import type { Translations } from './translations';
import type { ApiCostCenterCategory } from '../types/gloria';

type FinancialConfigurationTranslations = Translations['financialConfiguration'];

export interface CostCenterCategoryOption {
  code: ApiCostCenterCategory;
  label: string;
  examples: string;
}

/**
 * Catálogo de categorías de centro de costo compartido por el alta y la
 * edición. La documentación del endpoint POST/PUT declara un enum más corto
 * (OPERATIONS, MINISTRIES, ESPECIAL_PROJECT); se mantiene el catálogo completo
 * del producto hasta confirmar el contrato definitivo con el backend.
 */
export const DEFAULT_COST_CENTER_CATEGORY: ApiCostCenterCategory = 'OPERATIONS';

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
