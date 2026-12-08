import type { Translations } from './translations';
import type { ApiCostCenterCategory } from '../types/gloria';

type FinancialConfigurationTranslations = Translations['financialConfiguration'];

export interface CostCenterCategoryOption {
  code: ApiCostCenterCategory;
  label: string;
  examples: string;
}

/**
 * Categorías soportadas por la API para centros de costo.
 * El endpoint POST/PUT valida un enum cerrado: OPERATIONS, MINISTRIES y
 * ESPECIAL_PROJECT. Cualquier otro valor es rechazado con 422.
 */
export const COST_CENTER_CATEGORY_CODES: readonly ApiCostCenterCategory[] = [
  'OPERATIONS',
  'MINISTRIES',
  'ESPECIAL_PROJECT',
];

export const DEFAULT_COST_CENTER_CATEGORY: ApiCostCenterCategory = 'OPERATIONS';

export function getCostCenterCategoryOptions(
  text: FinancialConfigurationTranslations
): CostCenterCategoryOption[] {
  return [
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
      code: 'ESPECIAL_PROJECT',
      label: text.costCenterCategorySpecialProjects,
      examples: text.costCenterCategorySpecialProjectsExamples,
    },
  ];
}

/**
 * Normaliza una categoría recibida de la API al enum vigente.
 * Registros antiguos pueden traer valores fuera del enum; en ese caso se
 * devuelve `undefined` para que la UI solo ofrezca opciones válidas.
 */
export function normalizeCostCenterCategory(
  category: string | undefined
): ApiCostCenterCategory | undefined {
  if (!category) return undefined;
  return COST_CENTER_CATEGORY_CODES.includes(category as ApiCostCenterCategory)
    ? (category as ApiCostCenterCategory)
    : undefined;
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
