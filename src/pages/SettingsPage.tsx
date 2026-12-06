import React from 'react';
import { SettingsView } from '../components/SettingsView';
import { useChurchProfileQuery } from '../hooks/useChurchProfileQuery';
import { startWhatsappConnection } from '../lib/whatsappOAuth';
import { useGloriaStore } from '../store/useGloriaStore';

export const SettingsPage: React.FC = () => {
  const {
    data: churchProfile,
    isLoading: isChurchProfileLoading,
    isFetching: isChurchProfileFetching,
    error: churchProfileError,
    refetch: refetchChurchProfile,
  } = useChurchProfileQuery();

  const whatsappConfig = useGloriaStore((s) => s.whatsappConfig);
  const updateWhatsAppConfig = useGloriaStore((s) => s.updateWhatsAppConfig);

  return (
    <SettingsView
      whatsappConfig={whatsappConfig}
      onUpdateWhatsAppConfig={(w) => updateWhatsAppConfig(w)}
      churchProfile={churchProfile}
      isChurchProfileLoading={isChurchProfileLoading}
      isChurchProfileFetching={isChurchProfileFetching}
      churchProfileError={churchProfileError}
      onRetryChurchProfile={() => {
        void refetchChurchProfile();
      }}
      onConnectWhatsapp={() => startWhatsappConnection()}
    />
  );
};
