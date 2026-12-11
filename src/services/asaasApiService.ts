/**
 * Asaas banking integration API.
 * POST /api/v1/bank/asaas/connect
 */
import { gloriaApiFetch } from './dashboardApiService';

export interface ConnectAsaasAccountInput {
  connectionName: string;
  apiKey: string;
}

export interface AsaasConnectedAccount {
  accountId: string;
  externalAccountId: string;
  status: 'ACTIVE';
  connectionMode: 'EXTERNAL_API_KEY';
  accountNumber: {
    codeBank: string;
    agency: string;
    account: string;
    accountDigit: string;
  };
  availableBalanceInCents: number;
}

export const AsaasApiService = {
  /**
   * Exchanges the church Asaas API key for a connected external account.
   * The key is only sent to the API; it is never persisted by the frontend.
   */
  connect(input: ConnectAsaasAccountInput): Promise<AsaasConnectedAccount> {
    return gloriaApiFetch<AsaasConnectedAccount>(
      '/api/v1/bank/asaas/connect',
      {
        method: 'POST',
        body: JSON.stringify(input),
      }
    );
  },
};
