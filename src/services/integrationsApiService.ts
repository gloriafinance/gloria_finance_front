/**
 * Integrations API Service
 * Docs: https://api.gloriafinance.com.br/docs#tag/Integrations
 */
import { gloriaApiFetch } from './dashboardApiService';

export interface SetWhatsappCredentialsInput {
  code: string;
  redirectUri: string;
}

export interface SetWhatsappCredentialsResponse {
  message?: string;
  wabaId?: string;
  phoneNumberId?: string;
  isWhatsappConnected: boolean;
}

export interface ConnectTelegramResponse {
  token: string;
}


export function buildTelegramConnectUrl(token: string): string {
  return `https://t.me/GloriaFinanceBot?start=${encodeURIComponent(token.trim())}`;
}

export const IntegrationsApiService = {
  /**
   * POST /api/v1/integrations/whatsapp
   * Exchanges the Meta OAuth code and stores the church WhatsApp credentials.
   */
  setWhatsappCredentials(
    input: SetWhatsappCredentialsInput
  ): Promise<SetWhatsappCredentialsResponse> {
    return gloriaApiFetch<SetWhatsappCredentialsResponse>(
      '/api/v1/integrations/whatsapp',
      {
        method: 'POST',
        body: JSON.stringify(input),
      }
    );
  },

  /**
   * POST /api/v1/integrations/telegram
   * Generates a single-use temporary token bound to the current userId and churchId.
   */
  async connectTelegram(): Promise<ConnectTelegramResponse> {
    const response = await gloriaApiFetch<Partial<ConnectTelegramResponse>>(
      '/api/v1/integrations/telegram',
      {
        method: 'POST',
        body: JSON.stringify({}),
      }
    );

    const token = typeof response?.token === 'string' ? response.token.trim() : '';
    if (!token) {
      throw new Error('No se recibió un token válido para conectar Telegram.');
    }

    return { token };
  },
};
