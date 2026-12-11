/**
 * Member contributions API.
 * GET /api/v1/finance/contributions
 * GET /api/v1/finance/contributions/{contributionId}
 */
import { gloriaApiFetch } from './dashboardApiService';

export type ContributionStatus =
  | 'PROCESSED'
  | 'PENDING_VERIFICATION'
  | 'REJECTED'
  | 'REFUNDED';

export interface ContributionMember {
  memberId: string;
  name: string;
  churchId?: string;
}

export interface ContributionFinancialConcept {
  financialConceptId: string;
  name: string;
}

export interface ContributionAvailabilityAccount {
  accountName: string;
  symbol?: string;
}

export interface Contribution {
  contributionId: string;
  amount: number;
  status: ContributionStatus | string;
  createdAt?: string;
  paidAt?: string;
  bankTransferReceipt?: string;
  bankId?: string;
  type?: string;
  member: ContributionMember;
  financeConcept: ContributionFinancialConcept;
  availabilityAccount?: ContributionAvailabilityAccount;
}

export interface ContributionListFilters {
  memberId?: string;
  status?: ContributionStatus | '';
  startDate?: string;
  endDate?: string;
  page: number;
  perPage: number;
}

export interface ContributionListResponse {
  count: number;
  nextPag: number | null;
  results: Contribution[];
}

export interface UpdateContributionStatusInput {
  contributionId: string;
  status: 'PROCESSED' | 'REJECTED';
  availabilityAccountId?: string;
}

export const ContributionsApiService = {
  async list(filters: ContributionListFilters): Promise<ContributionListResponse> {
    const params = new URLSearchParams();
    if (filters.memberId) params.set('memberId', filters.memberId);
    if (filters.status) params.set('status', filters.status);
    if (filters.startDate) params.set('startDate', filters.startDate);
    if (filters.endDate) params.set('endDate', filters.endDate);
    params.set('page', String(filters.page));
    params.set('perPage', String(filters.perPage));

    return gloriaApiFetch<ContributionListResponse>(
      `/api/v1/finance/contributions?${params.toString()}`
    );
  },

  get(contributionId: string): Promise<Contribution> {
    return gloriaApiFetch<Contribution>(
      `/api/v1/finance/contributions/${encodeURIComponent(contributionId)}`
    );
  },

  updateStatus(
    input: UpdateContributionStatusInput
  ): Promise<{ message?: string }> {
    return gloriaApiFetch<{ message?: string }>(
      '/api/v1/finance/contributions',
      {
        method: 'PATCH',
        body: JSON.stringify({
          contributionId: input.contributionId,
          status: input.status,
          availabilityAccountId: input.availabilityAccountId ?? '',
        }),
      }
    );
  },
};
