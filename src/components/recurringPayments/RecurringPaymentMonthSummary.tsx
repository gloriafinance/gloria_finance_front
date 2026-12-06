import React from 'react';
import { CheckCircle2, Clock, Repeat, Wallet } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { formatCurrency } from '../../lib/formatters';
import { StatCard, StatGrid } from '../ui';

interface RecurringPaymentMonthSummaryProps {
  pending: number;
  paid: number;
  fixedPending: number;
  variablePending: number;
  currencySymbol: string;
  locale: string;
  isLoading: boolean;
}

export const RecurringPaymentMonthSummary: React.FC<
  RecurringPaymentMonthSummaryProps
> = ({
  pending,
  paid,
  fixedPending,
  variablePending,
  currencySymbol,
  locale,
  isLoading,
}) => {
  const { t } = useTranslation();
  const tr = t.recurringPayments;

  return (
    <StatGrid columns={4}>
      <StatCard
        label={tr.monthPending}
        value={isLoading ? '...' : pending}
        variant="purple"
        icon={<Clock className="w-5 h-5" />}
      />
      <StatCard
        label={tr.monthPaid}
        value={isLoading ? '...' : paid}
        variant="emerald"
        icon={<CheckCircle2 className="w-5 h-5" />}
      />
      <StatCard
        label={tr.monthFixedPending}
        value={
          isLoading
            ? '...'
            : formatCurrency(fixedPending, currencySymbol, locale)
        }
        variant="blue"
        icon={<Wallet className="w-5 h-5" />}
      />
      <StatCard
        label={tr.monthVariablePending}
        value={isLoading ? '...' : variablePending}
        variant="amber"
        icon={<Repeat className="w-5 h-5" />}
      />
    </StatGrid>
  );
};
