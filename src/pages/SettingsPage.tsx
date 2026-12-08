import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { SettingsView } from '../components/SettingsView';
import { TelegramConnectModal } from '../components/settings/TelegramConnectModal';
import { useChurchProfileQuery } from '../hooks/useChurchProfileQuery';
import { startWhatsappConnection } from '../lib/whatsappOAuth';
import {
  buildTelegramConnectUrl,
  IntegrationsApiService,
} from '../services/integrationsApiService';
import { useAuthStore } from '../store/useAuthStore';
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
  const isTelegramBotConnected = useAuthStore((s) => s.isTelegramBotConnected);

  const [telegramToken, setTelegramToken] = useState<string | null>(null);

  const connectTelegramMutation = useMutation({
    mutationFn: () => IntegrationsApiService.connectTelegram(),
    onSuccess: (data) => {
      setTelegramToken(data.token);
    },
  });

  const handleConnectTelegram = () => {
    connectTelegramMutation.reset();
    connectTelegramMutation.mutate();
  };

  const handleCloseTelegramModal = () => {
    setTelegramToken(null);
  };

  const telegramUrl = telegramToken ? buildTelegramConnectUrl(telegramToken) : '';
  const telegramConnectError =
    connectTelegramMutation.error instanceof Error
      ? connectTelegramMutation.error
      : null;

  return (
    <>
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
        isTelegramBotConnected={isTelegramBotConnected}
        isConnectingTelegram={connectTelegramMutation.isPending}
        telegramConnectError={telegramConnectError}
        onConnectTelegram={handleConnectTelegram}
      />

      <TelegramConnectModal
        key={telegramToken || 'telegram-connect-modal'}
        isOpen={Boolean(telegramToken)}
        telegramUrl={telegramUrl}
        onClose={handleCloseTelegramModal}
      />
    </>
  );
};
