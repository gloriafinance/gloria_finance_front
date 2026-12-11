import React, { useState } from 'react';
import { Building2, Church, Link2, MessageSquare, Settings } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import type { WhatsAppConfig } from '../types/gloria';
import type { ChurchProfile } from '../services/churchApiService';
import { useTranslation } from '../i18n/useTranslation';
import { asaasIntegrationCopy } from '../i18n/asaasIntegration';
import { PageHeader, UnderlineTabs } from './ui';
import type { TabItem } from './ui';
import { ChurchProfileTab } from './settings/ChurchProfileTab';
import { ChurchDepartmentsTab } from './settings/ChurchDepartmentsTab';
import { WhatsAppTab } from './settings/WhatsAppTab';
import { IntegrationsTab } from './settings/IntegrationsTab';

type SettingsSubTab = 'church' | 'integrations' | 'departments' | 'whatsapp';

interface SettingsViewProps {
  whatsappConfig: WhatsAppConfig;
  onUpdateWhatsAppConfig: (config: WhatsAppConfig) => void;
  churchProfile?: ChurchProfile;
  isChurchProfileLoading: boolean;
  isChurchProfileFetching: boolean;
  churchProfileError: Error | null;
  onRetryChurchProfile: () => void;
  onConnectWhatsapp: () => void;
  isTelegramBotConnected: boolean;
  isConnectingTelegram: boolean;
  telegramConnectError: Error | null;
  onConnectTelegram: () => void;
  isBrazil: boolean;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  whatsappConfig,
  onUpdateWhatsAppConfig,
  churchProfile,
  isChurchProfileLoading,
  isChurchProfileFetching,
  churchProfileError,
  onRetryChurchProfile,
  onConnectWhatsapp,
  isTelegramBotConnected,
  isConnectingTelegram,
  telegramConnectError,
  onConnectTelegram,
  isBrazil,
}) => {
  const { t, currentLang } = useTranslation();
  const asaasCopy = asaasIntegrationCopy[currentLang];
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const initialTab: SettingsSubTab =
    isBrazil && tabParam === 'integrations'
      ? 'integrations'
      : tabParam === 'departments' || tabParam === 'whatsapp'
        ? tabParam
        : 'church';
  const [subTab, setSubTab] = useState<SettingsSubTab>(initialTab);

  const tabs: TabItem<SettingsSubTab>[] = [
    {
      id: 'church',
      label: t.settingsPage.churchTab,
      icon: <Church className="w-4 h-4" />,
    },
    ...(isBrazil
      ? [
          {
            id: 'integrations' as const,
            label: asaasCopy.settingsTab,
            icon: <Link2 className="w-4 h-4" />,
          },
        ]
      : []),
    {
      id: 'departments',
      label: t.departments.settingsTab,
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      id: 'whatsapp',
      label: t.settingsPage.whatsappTab,
      icon: <MessageSquare className="w-4 h-4" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Settings Top Header */}
      <PageHeader
        eyebrow={t.settingsPage.eyebrow}
        title={t.settingsPage.title}
        subtitle={t.settingsPage.subtitle}
        icon={<Settings className="w-5 h-5" />}
      />

      {/* Settings Navigation Tabs */}
      <UnderlineTabs tabs={tabs} activeTab={subTab} onChange={setSubTab} />

      {subTab === 'church' && (
        <ChurchProfileTab
          profile={churchProfile}
          isLoading={isChurchProfileLoading}
          isFetching={isChurchProfileFetching}
          error={churchProfileError}
          onRetry={onRetryChurchProfile}
          onConnectWhatsapp={onConnectWhatsapp}
          isTelegramBotConnected={isTelegramBotConnected}
          isConnectingTelegram={isConnectingTelegram}
          telegramConnectError={telegramConnectError}
          onConnectTelegram={onConnectTelegram}
        />
      )}

      {isBrazil && subTab === 'integrations' && (
        <IntegrationsTab
          asaasConnected={Boolean(churchProfile?.asaasConnect)}
        />
      )}

      {subTab === 'departments' && <ChurchDepartmentsTab />}

      {subTab === 'whatsapp' && (
        <WhatsAppTab
          whatsappConfig={whatsappConfig}
          onUpdateWhatsAppConfig={onUpdateWhatsAppConfig}
        />
      )}
    </div>
  );
};
