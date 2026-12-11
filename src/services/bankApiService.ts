/**
 * Bank registration API.
 * POST /api/v1/bank
 */
import { gloriaApiFetch } from './dashboardApiService';

export type BankAccountKind = 'CURRENT' | 'SAVINGS' | 'PAYMENT' | 'SALARY';

export interface CreateBankInput {
  name: string;
  tag: string;
  codeBank: string;
  agency: string;
  account: string;
  accountDigit: string;
  accountType: BankAccountKind;
}

export interface CreateBankResponse {
  message?: string;
  bankId: string;
}

interface CreateBankApiResponse {
  message?: string;
  bankId?: string;
}

export const BankApiService = {
  async create(
    input: CreateBankInput,
    churchId: string
  ): Promise<CreateBankResponse> {
    const response = await gloriaApiFetch<CreateBankApiResponse>(
      '/api/v1/bank/',
      {
        method: 'POST',
        body: JSON.stringify({
          churchId,
          accountType: input.accountType,
          active: true,
          name: input.name,
          tag: input.tag,
          addressInstancePayment: 'Gloria Finance',
          bankInstruction: {
            codeBank: input.codeBank,
            agency: input.agency,
            account: `${input.account}-${input.accountDigit}`,
          },
        }),
      }
    );

    if (!response.bankId) {
      throw new Error('BANK_ID_MISSING');
    }

    return { message: response.message, bankId: response.bankId };
  },
};
