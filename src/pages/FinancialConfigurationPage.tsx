import React, { useState } from 'react';
import { FinancialConfigurationView } from '../components/FinancialConfigurationView';
import { useGloriaStore } from '../store/useGloriaStore';
import {
  useAvailabilityAccountsQuery,
  useCreateCostCenterMutation,
  useCreateStaticFinancialConceptPixMutation,
  useCostCentersQuery,
  useFinancialConceptsQuery,
  useCreateAvailabilityAccountMutation,
  useDeleteAvailabilityAccountMutation,
  useSaveFinancialConceptMutation,
  useUpdateAvailabilityAccountMutation,
  useUpdateCostCenterMutation,
} from '../hooks/useFinancialRecordsApiQueries';
import { useCreateBankMutation } from '../hooks/useBankApiQueries';
import { ConceptType, FilterFinancialConceptRequest, StatementCategory } from '../types/gloria';

export const FinancialConfigurationPage: React.FC = () => {
  const [conceptFilters, setConceptFilters] = useState<FilterFinancialConceptRequest>({});
  const saveConceptMutation = useSaveFinancialConceptMutation();
  const createCostCenterMutation = useCreateCostCenterMutation();
  const updateCostCenterMutation = useUpdateCostCenterMutation();
  const createAvailabilityAccountMutation = useCreateAvailabilityAccountMutation();
  const createBankMutation = useCreateBankMutation();
  const updateAvailabilityAccountMutation = useUpdateAvailabilityAccountMutation();
  const deleteAvailabilityAccountMutation = useDeleteAvailabilityAccountMutation();
  const createStaticPixMutation = useCreateStaticFinancialConceptPixMutation();
  const church = useGloriaStore((s) => s.church);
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
  const {
    data: availabilityAccounts = [],
    isLoading: availabilityAccountsLoading,
    isFetching: availabilityAccountsRefreshing,
    error: availabilityAccountsError,
    refetch: refetchAvailabilityAccounts,
  } = useAvailabilityAccountsQuery();
  const financialMonths = useGloriaStore((s) => s.financialMonths);

  const updateMonthStatus = useGloriaStore((s) => s.updateMonthStatus);

  const handleRefresh = () => {
    void Promise.all([
      refetchConcepts(),
      refetchCostCenters(),
      refetchAvailabilityAccounts(),
    ]);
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
      availabilityAccounts={availabilityAccounts}
      availabilityAccountsLoading={availabilityAccountsLoading}
      availabilityAccountsError={availabilityAccountsError}
      onRetryAvailabilityAccounts={() => void refetchAvailabilityAccounts()}
      onCreateAvailabilityAccount={(input) =>
        createAvailabilityAccountMutation.mutateAsync(input)
      }
      isCreatingAvailabilityAccount={createAvailabilityAccountMutation.isPending}
      onCreateBank={(input) => createBankMutation.mutateAsync(input)}
      isCreatingBank={createBankMutation.isPending}
      onUpdateAvailabilityAccount={(input) =>
        updateAvailabilityAccountMutation.mutateAsync(input)
      }
      isUpdatingAvailabilityAccount={updateAvailabilityAccountMutation.isPending}
      onDeleteAvailabilityAccount={(availabilityAccountId) =>
        deleteAvailabilityAccountMutation.mutateAsync(availabilityAccountId)
      }
      isDeletingAvailabilityAccount={deleteAvailabilityAccountMutation.isPending}
      concepts={concepts}
      conceptsLoading={conceptsLoading}
      conceptsError={conceptsError}
      onRetryConcepts={() => refetchConcepts()}
      isRefreshing={
        conceptsRefreshing ||
        costCentersRefreshing ||
        availabilityAccountsRefreshing
      }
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
