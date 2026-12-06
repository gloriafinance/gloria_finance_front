import React from 'react';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Scale,
} from 'lucide-react';
import { formatCurrency } from '../../lib/formatters';
import { useTranslation } from '../../i18n/useTranslation';
import { StatCard, StatGrid } from '../ui';

interface DashboardKpiGridProps {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  netSurplus: number;
  operatingRatio: number;
  accountsCount: number;
  totalAccountsCount?: number;
  otherCurrenciesCount?: number;
  currency: string;
  locale: string;
  // Trend comparisons
  prevIncome?: number;
  prevExpense?: number;
  prevNetResult?: number;
  incomeTrendPercent?: number | null;
  expenseTrendPercent?: number | null;
}

export const DashboardKpiGrid: React.FC<DashboardKpiGridProps> = ({
  totalBalance,
  totalIncome,
  totalExpense,
  netSurplus,
  operatingRatio,
  accountsCount,
  totalAccountsCount: _totalAccountsCount,
  otherCurrenciesCount = 0,
  currency,
  locale,
  prevIncome = 0,
  incomeTrendPercent = null,
  expenseTrendPercent = null,
}) => {
  const { t } = useTranslation();
  const formatMoney = (amount: number) => formatCurrency(amount, currency, locale);

  const isSurplus = netSurplus >= 0;
  const netMargin = totalIncome > 0 ? Math.round((netSurplus / totalIncome) * 100) : 0;

  return (
    <StatGrid columns={4}>
      {/* KPI 1: Disponibilidade Total Consolidada */}
      <StatCard
        label={t.dashboard.totalAvailability}
        value={formatMoney(totalBalance)}
        variant="purple"
        icon={<Wallet className="w-5 h-5" />}
        subtitle={
          otherCurrenciesCount > 0
            ? `${accountsCount} ${t.dashboard.accountsInTreasury} (${currency})`
            : `${accountsCount} ${t.dashboard.accountsInTreasury}`
        }
        footer={
          otherCurrenciesCount > 0
            ? `Saldo em ${currency} (+${otherCurrenciesCount} em outras moedas)`
            : "Saldo total em bancos e caixas"
        }
      />

      {/* KPI 2: Receitas Operacionais com Tendência */}
      <StatCard
        label={t.dashboard.periodIncome}
        value={`+${formatMoney(totalIncome)}`}
        variant="emerald"
        icon={<ArrowUpRight className="w-5 h-5" />}
        trend={
          incomeTrendPercent !== null
            ? {
                value: `${Math.abs(incomeTrendPercent)}%`,
                isPositive: incomeTrendPercent >= 0,
                label: `vs. anterior (${formatMoney(prevIncome)})`,
              }
            : undefined
        }
        footer="Dízimos, ofertas e doações recebidas"
      />

      {/* KPI 3: Despesas Operacionais com Comprometimento */}
      <StatCard
        label={t.dashboard.periodExpense}
        value={`-${formatMoney(totalExpense)}`}
        variant="rose"
        icon={<ArrowDownRight className="w-5 h-5" />}
        trend={
          expenseTrendPercent !== null
            ? {
                value: `${Math.abs(expenseTrendPercent)}%`,
                isPositive: expenseTrendPercent <= 0,
                label: `Comprometimento: ${operatingRatio}%`,
              }
            : undefined
        }
        footer="Pagamentos e custos do exercício"
      />

      {/* KPI 4: Resultado Líquido (Superávit / Déficit) */}
      <StatCard
        label={isSurplus ? 'SUPERÁVIT OPERACIONAL' : 'DÉFICIT OPERACIONAL'}
        value={`${isSurplus ? '+' : ''}${formatMoney(netSurplus)}`}
        variant={isSurplus ? 'emerald' : 'rose'}
        icon={<Scale className="w-5 h-5" />}
        subtitle={`Margem ${netMargin}% · ${isSurplus ? 'Desempenho positivo' : 'Atenção aos custos'}`}
        footer={`${t.dashboard.surplusDeficit} (Receitas - Despesas)`}
      />
    </StatGrid>
  );
};