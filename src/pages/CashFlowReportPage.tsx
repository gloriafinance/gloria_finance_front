import React from 'react';
import { ReportsView } from '../components/ReportsView';
import { useGloriaStore } from '../store/useGloriaStore';

export const CashFlowReportPage: React.FC = () => {
  const records = useGloriaStore((s) => s.records);
  const accounts = useGloriaStore((s) => s.accounts);
  const church = useGloriaStore((s) => s.church);
  const costCenters = useGloriaStore((s) => s.costCenters);
  const concepts = useGloriaStore((s) => s.concepts);
  return (
    <ReportsView
      records={records}
      accounts={accounts}
      church={church}
      costCenters={costCenters}
      concepts={concepts}
      initialReport="cash_flow"
    />
  );
};
