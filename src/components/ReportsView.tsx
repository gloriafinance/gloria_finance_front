import React, { useState } from 'react';
import { Printer, TrendingUp, Users, Wallet } from 'lucide-react';
import {
  FinancialRecord,
  BankAccount,
  ChurchTenant,
  CostCenter,
  FinancialConcept,
} from '../types/gloria';
import { CashFlowReport } from './CashFlowReport';
import { IncomeStatementReport } from './IncomeStatementReport';
import { MonthlyTithesReport } from './MonthlyTithesReport';
import { PageHeader, PageHeaderAction, UnderlineTabs } from './ui';
import type { TabItem } from './ui';

export type ReportType = 'cash_flow' | 'income_statement' | 'monthly_tithes';

interface ReportsViewProps {
  records: FinancialRecord[];
  accounts: BankAccount[];
  church: ChurchTenant;
  costCenters: CostCenter[];
  concepts: FinancialConcept[];
  initialReport?: ReportType;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  records,
  accounts,
  church,
  costCenters,
  concepts,
  initialReport,
}) => {
  const [activeReport, setActiveReport] = useState<ReportType>(initialReport || 'cash_flow');

  const reportTabs: TabItem<ReportType>[] = [
    {
      id: 'cash_flow',
      label: 'Flujo de Caja (Cash Flow)',
      icon: <Wallet className="w-4 h-4" />,
    },
    {
      id: 'income_statement',
      label: 'Estado de Resultados',
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      id: 'monthly_tithes',
      label: 'Diezmos Mensuales',
      icon: <Users className="w-4 h-4" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Header with Report Switcher & Actions */}
      <PageHeader
        eyebrow="MÓDULO OFICIAL DE RELATÓRIOS"
        title="Informes Financieros & Mayordomía"
        subtitle="Flujo de Caja, Estado de Resultados por Departamento y Diezmos Mensuales."
        icon={<Wallet className="w-5 h-5" />}
        className="print:hidden"
        actions={
          <>
            {activeReport !== 'cash_flow' && <PageHeaderAction
              variant="primary"
              onClick={() => window.print()}
              icon={<Printer className="w-4 h-4" />}
            >
              <span>Imprimir Informe</span>
            </PageHeaderAction>}
          </>
        }
      />

      {/* 2. Official Gloria Finance Report Tabs (3 Engines) */}
      <UnderlineTabs
        tabs={reportTabs}
        activeTab={activeReport}
        onChange={setActiveReport}
        className="print:hidden"
      />

      {/* ========================================================================= */}
      {/* ENGINE 1: DRE (Demonstrativo de Resultados do Exercício)                   */}
      {/* ========================================================================= */}
      {activeReport === 'cash_flow' && (
        <CashFlowReport
          records={records}
          accounts={accounts}
          church={church}
          costCenters={costCenters}
          concepts={concepts}
        />
      )}

      {/* ========================================================================= */}
      {/* ENGINE 3: DEMOSTRATIVO DE RECEITAS E DESPESAS (INCOME STATEMENT)         */}
      {/* ========================================================================= */}
      {activeReport === 'income_statement' && (
        <IncomeStatementReport churchId={church.id} />
      )}

      {/* ========================================================================= */}
      {/* ENGINE 4: DÍZIMOS MENSAIS & DÍZIMO DOS DÍZIMOS (MONTHLY TITHES)            */}
      {/* ========================================================================= */}
      {activeReport === 'monthly_tithes' && (
        <MonthlyTithesReport churchId={church.id} />
      )}
    </div>
  );
};
