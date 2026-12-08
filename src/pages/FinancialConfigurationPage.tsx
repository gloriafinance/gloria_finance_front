import React, { useState } from 'react';
import { FinancialConfigurationView } from '../components/FinancialConfigurationView';
import { useGloriaStore } from '../store/useGloriaStore';
import {
  useCreateCostCenterMutation,
  useCreateStaticFinancialConceptPixMutation,
  useCostCentersQuery,
  useFinancialConceptsQuery,
  useSaveFinancialConceptMutation,
  useUpdateCostCenterMutation,
} from '../hooks/useFinancialRecordsApiQueries';
import { ConceptType, FilterFinancialConceptRequest, StatementCategory } from '../types/gloria';

export const FinancialConfigurationPage: React.FC = () => {
  const [conceptFilters, setConceptFilters] = useState<FilterFinancialConceptRequest>({});
  const saveConceptMutation = useSaveFinancialConceptMutation();
  const createCostCenterMutation = useCreateCostCenterMutation();
  const updateCostCenterMutation = useUpdateCostCenterMutation();
  const createStaticPixMutation = useCreateStaticFinancialConceptPixMutation();
  const church = useGloriaStore((s) => s.church);
  const accounts = useGloriaStore((s) => s.accounts);
  const {
    data: apiConcepts = [],
    isLoading: conceptsLoading,
    isFetching: conceptsRefreshing,
    error: conceptsError,
    refetch: refetchConcepts,
  } = useFinancialConceptsQuery(conceptFilters);
  const concepts = apiConcepts;
  const {
    data: costCenters = [],
    isLoading: costCentersLoading,
    isFetching: costCentersRefreshing,
    error: costCentersError,
    refetch: refetchCostCenters,
  } = useCostCentersQuery();
  const financialMonths = useGloriaStore((s) => s.financialMonths);

  const updateChurch = useGloriaStore((s) => s.updateChurch);
  const updateMonthStatus = useGloriaStore((s) => s.updateMonthStatus);

  const handleRefresh = () => {
    void Promise.all([refetchConcepts(), refetchCostCenters()]);
  };

  const handleToggleMonthStatus = (monthId: string) => {
    const month = financialMonths.find((m) => m.id === monthId);
    if (!month) return;
    const newStatus = month.status === 'OPEN' ? 'CLOSED' : 'OPEN';
    updateMonthStatus(monthId, newStatus);
  };

  return (
    <FinancialConfigurationView
      church={church}
      onUpdateChurch={(c) => updateChurch(c)}
      accounts={accounts}
      concepts={concepts}
      conceptsLoading={conceptsLoading}
      conceptsError={conceptsError}
      onRetryConcepts={() => refetchConcepts()}
      isRefreshing={conceptsRefreshing || costCentersRefreshing}
      onRefresh={handleRefresh}
      conceptFilters={conceptFilters}
      onConceptFiltersChange={(nextFilters) => {
        setConceptFilters({
          ...nextFilters,
          type: nextFilters.type ? nextFilters.type as ConceptType : undefined,
          statementCategory: nextFilters.statementCategory
            ? nextFilters.statementCategory as StatementCategory
            : undefined,
        });
      }}
      onSaveConcept={(input) => saveConceptMutation.mutateAsync(input)}
      isSavingConcept={saveConceptMutation.isPending}
      onCreateStaticPix={(concept) => createStaticPixMutation.mutateAsync(concept)}
      creatingPixConceptId={createStaticPixMutation.isPending
        ? createStaticPixMutation.variables?.id ?? null
        : null}
      costCenters={costCenters}
      costCentersLoading={costCentersLoading}
      costCentersError={costCentersError}
      onRetryCostCenters={() => void refetchCostCenters()}
      onCreateCostCenter={(input) => createCostCenterMutation.mutateAsync(input)}
      isCreatingCostCenter={createCostCenterMutation.isPending}
      onUpdateCostCenter={(input) => updateCostCenterMutation.mutateAsync(input)}
      isUpdatingCostCenter={updateCostCenterMutation.isPending}
      financialMonths={financialMonths}
      onToggleMonthStatus={handleToggleMonthStatus}
    />
  );
};
