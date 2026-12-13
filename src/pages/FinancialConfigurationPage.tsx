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
import {
  useFinancialMonthsQuery,
  useToggleFinancialMonthMutation,
} from '../hooks/useFinancialMonthsApiQueries';
import { ConceptType, FilterFinancialConceptRequest, StatementCategory } from '../types/gloria';

export const FinancialConfigurationPage: React.FC = () => {
  const [conceptFilters, setConceptFilters] = useState<FilterFinancialConceptRequest>({});
  const currentYear = new Date().getFullYear();
  const [financialMonthsYear, setFinancialMonthsYear] = useState(currentYear);
  const financialMonthYears = Array.from(
    { length: 7 },
    (_, index) => currentYear + 1 - index,
  );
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
    data: financialMonths = [],
    isLoading: financialMonthsLoading,
    isFetching: financialMonthsRefreshing,
    error: financialMonthsError,
    refetch: refetchFinancialMonths,
  } = useFinancialMonthsQuery(financialMonthsYear);
  const toggleFinancialMonthMutation = useToggleFinancialMonthMutation(
    financialMonthsYear,
  );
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
  const handleRefresh = () => {
    void Promise.all([
      refetchConcepts(),
      refetchCostCenters(),
      refetchAvailabilityAccounts(),
      refetchFinancialMonths(),
    ]);
  };

  const handleToggleMonthStatus = async (
    month: (typeof financialMonths)[number],
  ) => {
    await toggleFinancialMonthMutation.mutateAsync({
      action: month.closed ? 'open' : 'close',
      month: month.month,
      year: month.year,
    });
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
        availabilityAccountsRefreshing ||
        financialMonthsRefreshing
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
      financialMonthsYear={financialMonthsYear}
      financialMonthYears={financialMonthYears}
      onFinancialMonthsYearChange={setFinancialMonthsYear}
      financialMonthsLoading={financialMonthsLoading}
      financialMonthsError={financialMonthsError}
      onRetryFinancialMonths={() => void refetchFinancialMonths()}
      isTogglingMonth={toggleFinancialMonthMutation.isPending && toggleFinancialMonthMutation.variables
        ? `${toggleFinancialMonthMutation.variables.year}-${toggleFinancialMonthMutation.variables.month}`
        : null}
      onToggleMonthStatus={handleToggleMonthStatus}
    />
  );
};
