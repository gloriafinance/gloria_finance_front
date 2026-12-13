import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Building, Calendar, CreditCard, Landmark, RefreshCw, Tag } from 'lucide-react';
import type {
  ChurchTenant,
  ApiCostCenter,
  FinancialConcept,
  FinancialConceptPix,
  FilterFinancialConceptRequest,
} from '../types/gloria';
import type {
  CreateBankInput,
  CreateBankResponse,
} from '../services/bankApiService';
import type { FinancialMonthApiRecord } from '../services/financialMonthsApiService';
import { ConceptsTab } from './settings/ConceptsTab';
import { CostCentersTab } from './settings/CostCentersTab';
import { AccountsTab } from './settings/AccountsTab';
import { FinancialMonthsTab } from './settings/FinancialMonthsTab';
import { useTranslation } from '../i18n/useTranslation';
import { PageHeader, PageHeaderAction, UnderlineTabs } from './ui';
import type { TabItem } from './ui';
import type { SaveFinancialConceptInput } from '../hooks/useFinancialRecordsApiQueries';
import type {
  CreateAvailabilityAccountInput,
  CreateCostCenterInput,
  UpdateAvailabilityAccountInput,
  UpdateCostCenterInput,
} from '../hooks/useFinancialRecordsApiQueries';
import type { ApiAvailabilityAccount } from '../services/dashboardApiService';

type FinancialConfigurationSubTab =
  | 'concepts'
  | 'cost_centers'
  | 'accounts'
  | 'months';

interface FinancialConfigurationViewProps {
  church: ChurchTenant;
  availabilityAccounts: ApiAvailabilityAccount[];
  availabilityAccountsLoading: boolean;
  availabilityAccountsError: unknown;
  onRetryAvailabilityAccounts: () => void;
  onCreateAvailabilityAccount: (
    input: CreateAvailabilityAccountInput
  ) => Promise<unknown>;
  isCreatingAvailabilityAccount: boolean;
  onCreateBank: (input: CreateBankInput) => Promise<CreateBankResponse>;
  isCreatingBank: boolean;
  onUpdateAvailabilityAccount: (
    input: UpdateAvailabilityAccountInput
  ) => Promise<unknown>;
  isUpdatingAvailabilityAccount: boolean;
  onDeleteAvailabilityAccount: (
    availabilityAccountId: string
  ) => Promise<unknown>;
  isDeletingAvailabilityAccount: boolean;
  concepts: FinancialConcept[];
  conceptsLoading: boolean;
  conceptsError: unknown;
  onRetryConcepts: () => void;
  isRefreshing: boolean;
  onRefresh: () => void;
  conceptFilters: FilterFinancialConceptRequest;
  onConceptFiltersChange: (filters: FilterFinancialConceptRequest) => void;
  onSaveConcept: (input: SaveFinancialConceptInput) => Promise<unknown>;
  isSavingConcept: boolean;
  onCreateStaticPix: (
    concept: Pick<FinancialConcept, 'id' | 'type'>
  ) => Promise<FinancialConceptPix>;
  creatingPixConceptId: string | null;
  costCenters: ApiCostCenter[];
  costCentersLoading: boolean;
  costCentersError: unknown;
  onRetryCostCenters: () => void;
  onCreateCostCenter: (input: CreateCostCenterInput) => Promise<unknown>;
  isCreatingCostCenter: boolean;
  onUpdateCostCenter: (input: UpdateCostCenterInput) => Promise<unknown>;
  isUpdatingCostCenter: boolean;
  financialMonths: FinancialMonthApiRecord[];
  financialMonthsYear: number;
  financialMonthYears: number[];
  onFinancialMonthsYearChange: (year: number) => void;
  financialMonthsLoading: boolean;
  financialMonthsError: unknown;
  onRetryFinancialMonths: () => void;
  isTogglingMonth: string | null;
  onToggleMonthStatus: (month: FinancialMonthApiRecord) => Promise<void>;
}

export const FinancialConfigurationView: React.FC<
  FinancialConfigurationViewProps
> = ({
  church,
  availabilityAccounts,
  availabilityAccountsLoading,
  availabilityAccountsError,
  onRetryAvailabilityAccounts,
  onCreateAvailabilityAccount,
  isCreatingAvailabilityAccount,
  onCreateBank,
  isCreatingBank,
  onUpdateAvailabilityAccount,
  isUpdatingAvailabilityAccount,
  onDeleteAvailabilityAccount,
  isDeletingAvailabilityAccount,
  concepts,
  conceptsLoading,
  conceptsError,
  onRetryConcepts,
  isRefreshing,
  onRefresh,
  conceptFilters,
  onConceptFiltersChange,
  onSaveConcept,
  isSavingConcept,
  onCreateStaticPix,
  creatingPixConceptId,
  costCenters,
  costCentersLoading,
  costCentersError,
  onRetryCostCenters,
  onCreateCostCenter,
  isCreatingCostCenter,
  onUpdateCostCenter,
  isUpdatingCostCenter,
  financialMonths,
  financialMonthsYear,
  financialMonthYears,
  onFinancialMonthsYearChange,
  financialMonthsLoading,
  financialMonthsError,
  onRetryFinancialMonths,
  isTogglingMonth,
  onToggleMonthStatus,
}) => {
  const { t } = useTranslation();
  const text = t.financialConfiguration;
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const validTabs: FinancialConfigurationSubTab[] = [
    'concepts',
    'cost_centers',
    'accounts',
    'months',
  ];
  const initialTab = validTabs.includes(
    tabParam as FinancialConfigurationSubTab
  )
    ? (tabParam as FinancialConfigurationSubTab)
    : 'concepts';
  const [subTab, setSubTab] =
    useState<FinancialConfigurationSubTab>(initialTab);

  const tabs: TabItem<FinancialConfigurationSubTab>[] = [
    {
      id: 'concepts',
      label: text.conceptsTab,
      icon: <Tag className="w-4 h-4" />,
    },
    {
      id: 'cost_centers',
      label: text.costCentersTab,
      icon: <Building className="w-4 h-4" />,
    },
    {
      id: 'accounts',
      label: text.accountsTab,
      icon: <CreditCard className="w-4 h-4" />,
    },
    {
      id: 'months',
      label: text.monthsTab,
      icon: <Calendar className="w-4 h-4" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Financial Configuration Header */}
      <PageHeader
        eyebrow={text.administration}
        title={text.configurationTitle}
        subtitle={text.configurationSubtitle}
        icon={<Landmark className="w-5 h-5" />}
        actions={
          <PageHeaderAction
            variant="outline"
            icon={<RefreshCw className="w-4 h-4" />}
            isLoading={isRefreshing}
            onClick={onRefresh}
          >
            {t.common.refresh}
          </PageHeaderAction>
        }
      />

      {/* Navigation Tabs */}
      <UnderlineTabs tabs={tabs} activeTab={subTab} onChange={setSubTab} />

      {subTab === 'concepts' && (
        <ConceptsTab
          concepts={concepts}
          onSaveConcept={onSaveConcept}
          isSaving={isSavingConcept}
          onCreateStaticPix={onCreateStaticPix}
          creatingPixConceptId={creatingPixConceptId}
          isLoading={conceptsLoading}
          error={conceptsError}
          onRetry={onRetryConcepts}
          filters={conceptFilters}
          onFiltersChange={onConceptFiltersChange}
        />
      )}

      {subTab === 'cost_centers' && (
        <CostCentersTab
          costCenters={costCenters}
          isLoading={costCentersLoading}
          error={costCentersError}
          onRetry={onRetryCostCenters}
          onCreateCostCenter={onCreateCostCenter}
          isCreatingCostCenter={isCreatingCostCenter}
          onUpdateCostCenter={onUpdateCostCenter}
          isUpdatingCostCenter={isUpdatingCostCenter}
        />
      )}

      {subTab === 'accounts' && (
        <AccountsTab
          accounts={availabilityAccounts}
          isLoading={availabilityAccountsLoading}
          error={availabilityAccountsError}
          onRetry={onRetryAvailabilityAccounts}
          onCreateAccount={onCreateAvailabilityAccount}
          isCreatingAccount={isCreatingAvailabilityAccount}
          onCreateBank={onCreateBank}
          isCreatingBank={isCreatingBank}
          onUpdateAccount={onUpdateAvailabilityAccount}
          isUpdatingAccount={isUpdatingAvailabilityAccount}
          onDeleteAccount={onDeleteAvailabilityAccount}
          isDeletingAccount={isDeletingAvailabilityAccount}
          church={church}
        />
      )}

      {subTab === 'months' && (
        <FinancialMonthsTab
          key={financialMonthsYear}
          financialMonths={financialMonths}
          year={financialMonthsYear}
          availableYears={financialMonthYears}
          onYearChange={onFinancialMonthsYearChange}
          isLoading={financialMonthsLoading}
          error={financialMonthsError}
          onRetry={onRetryFinancialMonths}
          isTogglingMonth={isTogglingMonth}
          onToggleMonthStatus={onToggleMonthStatus}
        />
      )}
    </div>
  );
};
