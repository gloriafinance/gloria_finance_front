import React from 'react';
import { CalendarDays, Settings2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/useTranslation';
import { TabItem, UnderlineTabs } from '../ui';

type RecurringPaymentsTab = 'month' | 'configuration';

interface RecurringPaymentsTabsProps {
  active: RecurringPaymentsTab;
}

export const RecurringPaymentsTabs: React.FC<RecurringPaymentsTabsProps> = ({
  active,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const tabs: TabItem<RecurringPaymentsTab>[] = [
    {
      id: 'month',
      label: t.recurringPayments.tabMonth,
      icon: <CalendarDays className="w-4 h-4" />,
    },
    {
      id: 'configuration',
      label: t.recurringPayments.tabConfiguration,
      icon: <Settings2 className="w-4 h-4" />,
    },
  ];

  return (
    <UnderlineTabs
      tabs={tabs}
      activeTab={active}
      onChange={(tab) =>
        navigate(
          tab === 'month'
            ? '/recurring-payments'
            : '/recurring-payments/configuration'
        )
      }
    />
  );
};
