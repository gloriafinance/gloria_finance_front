import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';
import { Sidebar } from '../components/Sidebar';
import { AddRecordModal } from '../components/AddRecordModal';
import { GloriaAssistantModal } from '../components/GloriaAssistantModal';
import { useGloriaStore } from '../store/useGloriaStore';
import { useAuthStore } from '../store/useAuthStore';
import { useMountEffect } from '../hooks/use-mount-effect';
import {
  useCreateFinancialRecordMutation,
  useFinancialConceptsQuery,
  useCostCentersQuery,
} from '../hooks/useFinancialRecordsApiQueries';
import { useDashboardAvailabilityAccountsQuery } from '../hooks/useDashboardApiQueries';
import { BankAccount, FinancialConcept, CostCenter } from '../types/gloria';
import { resolveCurrencySymbol } from '../lib/formatters';

export const RootLayout: React.FC = () => {
  const isDarkMode = useGloriaStore((s) => s.isDarkMode);
  const church = useGloriaStore((s) => s.church);
  const localAccounts = useGloriaStore((s) => s.accounts);
  const records = useGloriaStore((s) => s.records);
  const members = useGloriaStore((s) => s.members);
  const localConcepts = useGloriaStore((s) => s.concepts);
  const localCostCenters = useGloriaStore((s) => s.costCenters);

  // Authenticated Session Store Context
  const sessionChurch = useAuthStore((s) => s.churchSession);
  const authSymbolMoney = useAuthStore((s) => s.symbolFormatMoney);
  const authCurrencySymbol = useAuthStore((s) => s.currencySymbol);
  const authLang = useAuthStore((s) => s.lang);

  const effectiveChurch = React.useMemo(() => {
    const rawSymbol = authSymbolMoney || sessionChurch?.symbolFormatMoney || church.symbolFormatMoney || 'R$';
    const resolvedSymbol = resolveCurrencySymbol(authCurrencySymbol || rawSymbol || church.currency || 'R$');

    return {
      ...church,
      id: sessionChurch?.churchId || church.id,
      name: sessionChurch?.name || church.name,
      currency: resolvedSymbol,
      symbolFormatMoney: rawSymbol,
      lang: authLang || sessionChurch?.lang || church.lang || 'pt-BR',
      country: sessionChurch?.country || church.country || 'BR',
    };
  }, [church, sessionChurch, authSymbolMoney, authCurrencySymbol, authLang]);

  // Real Accounts from Gloria Finance API
  const { data: rawApiAccounts = [] } = useDashboardAvailabilityAccountsQuery();
  const accounts: BankAccount[] = React.useMemo(() => {
    if (rawApiAccounts.length === 0) return localAccounts;
    return rawApiAccounts.map((a, idx) => ({
      id: a.availabilityAccountId,
      name: a.accountName,
      bank: a.source?.name || a.accountType,
      accountNumber: a.source?.bankInstruction?.account || '—',
      balance: a.balance,
      type: a.accountType === 'CASH' ? 'cash' : 'checking',
      accountType: a.accountType,
      color: idx % 3 === 0 ? '#462371' : idx % 3 === 1 ? '#3bd501' : '#FF9E01',
      symbol: a.symbol,
    }));
  }, [rawApiAccounts, localAccounts]);

  // Real Financial Concepts from Gloria Finance API
  const { data: rawApiConcepts = [] } = useFinancialConceptsQuery();
  const concepts: FinancialConcept[] = React.useMemo(() => {
    if (rawApiConcepts.length === 0) return localConcepts;
    return rawApiConcepts.map((c: any) => ({
      id: c.financialConceptId || c.id,
      name: c.name || 'Concepto',
      description: c.description || c.name || '',
      code: c.code || '',
      type: c.type || 'INCOME',
      statementCategory: c.statementCategory || 'OTHER',
      active: c.active !== false,
      affectsCashFlow: c.affectsCashFlow ?? true,
      affectsResult: c.affectsResult ?? true,
      affectsBalance: c.affectsBalance ?? true,
      isOperational: c.isOperational ?? true,
    }));
  }, [rawApiConcepts, localConcepts]);

  // Real Cost Centers from Gloria Finance API
  const { data: rawApiCostCenters = [] } = useCostCentersQuery();
  const costCenters: CostCenter[] = React.useMemo(() => {
    if (rawApiCostCenters.length === 0) return localCostCenters;
    return rawApiCostCenters.map((cc: any) => ({
      id: cc.costCenterId || cc.id,
      name: cc.name || 'Centro de Costo',
      description: cc.description || '',
      code: cc.code || '',
      leader: cc.leader || '',
      budget: cc.budget || 0,
      spent: cc.spent || 0,
      color: '#462371',
      active: true,
    }));
  }, [rawApiCostCenters, localCostCenters]);

  // Sync dark mode class once on mount
  useMountEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', isDarkMode);
    }
  });

  // Modal states from Zustand
  const isAddRecordOpen = useGloriaStore((s) => s.isAddRecordOpen);
  const isAssistantOpen = useGloriaStore((s) => s.isAssistantOpen);
  const assistantInitialQuery = useGloriaStore((s) => s.assistantInitialQuery);
  const selectedMemberForRecord = useGloriaStore((s) => s.selectedMemberForRecord);

  // Actions & Mutations
  const { mutateAsync: createRecordApiAsync } = useCreateFinancialRecordMutation();
  const closeAddRecord = useGloriaStore((s) => s.closeAddRecord);
  const closeAssistant = useGloriaStore((s) => s.closeAssistant);

  return (
    <div className="h-screen w-screen overflow-hidden bg-canvas dark:bg-canvas-dark text-slate-800 dark:text-slate-100 flex flex-col font-sans antialiased transition-colors duration-200">
      {/* Top Header */}
      <Header />

      {/* Main Workspace with 100% full-height sidebar and independent scrollable outlet */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left Navigation Sidebar - 100% height of the remaining viewport */}
        <Sidebar />

        {/* Dynamic Page Outlet with independent vertical scrolling */}
        <main className="flex-1 min-w-0 h-full overflow-y-auto bg-canvas dark:bg-canvas-dark p-5 sm:p-7">
          <Outlet />
        </main>
      </div>

      {/* Global Add Record Modal - Synchronized with Gloria Finance API */}
      <AddRecordModal
        isOpen={isAddRecordOpen}
        onClose={closeAddRecord}
        accounts={accounts}
        church={effectiveChurch}
        concepts={concepts}
        costCenters={costCenters}
        onSave={async (payload) => {
          await createRecordApiAsync({
            ...payload,
            status: 'confirmed',
          });
        }}
      />

      {/* Global Gloria AI Assistant Modal */}
      <GloriaAssistantModal
        isOpen={isAssistantOpen}
        onClose={closeAssistant}
        church={effectiveChurch}
        accounts={accounts}
        records={records}
        initialQuery={assistantInitialQuery}
      />
    </div>
  );
};
