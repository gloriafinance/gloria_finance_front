import React from 'react';
import { CalendarClock, CheckCircle2, PauseCircle, Repeat } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { formatCurrency } from '../../lib/formatters';
import { StatCard, StatGrid } from '../ui';

interface RecurringPaymentsSummaryProps {
  total: number;
  active: number;
  inactive: number;
  fixedMonthly: number;
  currencySymbol: string;
  locale: string;
  isLoading: boolean;
}

export const RecurringPaymentsSummary: React.FC<RecurringPaymentsSummaryProps> = ({
  total,
  active,
  inactive,
  fixedMonthly,
  currencySymbol,
  locale,
  isLoading,
}) => {
  const { t } = useTranslation();
  const tr = t.recurringPayments;

  return (
    <StatGrid columns={4}>
      <StatCard
        label={tr.summaryTotal}
        value={isLoading ? '...' : total}
        variant="purple"
        icon={<Repeat className="w-5 h-5" />}
      />
      <StatCard
        label={tr.summaryActive}
        value={isLoading ? '...' : active}
        variant="emerald"
        icon={<CheckCircle2 className="w-5 h-5" />}
      />
      <StatCard
        label={tr.summaryInactive}
        value={isLoading ? '...' : inactive}
        variant="slate"
        icon={<PauseCircle className="w-5 h-5" />}
      />
      <StatCard
        label={tr.summaryFixedMonthly}
        value={
          isLoading ? '...' : formatCurrency(fixedMonthly, currencySymbol, locale)
        }
        variant="blue"
        icon={<CalendarClock className="w-5 h-5" />}
      />
    </StatGrid>
  );
};
