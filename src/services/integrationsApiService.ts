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
};
