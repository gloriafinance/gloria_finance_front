import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AccountReceivableApiService,
  AccountReceivableFilterParams,
  AccountReceivablePaginatedResponse,
  ApiAccountReceivableItem,
  CreateAccountReceivablePayload,
  PayAccountReceivablePayload,
} from '../services/accountReceivableApiService';
import { useAuthStore } from '../store/useAuthStore';

export const ACCOUNTS_RECEIVABLE_QUERY_KEY = ['accountsReceivable'] as const;

export interface AccountsReceivableSummaryResult {
  items: ApiAccountReceivableItem[];
  totalCount: number;
  isComplete: boolean;
}

/**
 * Hook to fetch paginated and filtered accounts receivable from Gloria Finance API.
 * GET /api/v1/account-receivable
 */
export function useAccountsReceivableQuery(filters: AccountReceivableFilterParams = {}) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<AccountReceivablePaginatedResponse>({
    queryKey: [...ACCOUNTS_RECEIVABLE_QUERY_KEY, churchId, filters],
    queryFn: () => AccountReceivableApiService.list(filters),
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}

/**
 * Hook to fetch all accounts receivable matching the active API filters (status/type)
 * so summary KPIs reflect the full filtered dataset rather than only the current page.
 */
export function useAccountsReceivableSummaryQuery(
  filters: Pick<AccountReceivableFilterParams, 'status' | 'type'> = {},
  enabled: boolean = true
) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<AccountsReceivableSummaryResult>({
    queryKey: [...ACCOUNTS_RECEIVABLE_QUERY_KEY, 'summary', churchId, filters],
    queryFn: () => AccountReceivableApiService.listAllForSummary(filters),
    enabled: Boolean(token) && enabled,
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}

/**
 * Mutation hook to create a new account receivable.
 * POST /api/v1/account-receivable
 */
export function useCreateAccountReceivableMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateAccountReceivablePayload) =>
      AccountReceivableApiService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNTS_RECEIVABLE_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['financialRecords'] });
    },
  });
}

export function usePayAccountReceivableMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: PayAccountReceivablePayload) => AccountReceivableApiService.pay(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ACCOUNTS_RECEIVABLE_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      void queryClient.invalidateQueries({ queryKey: ['availabilityAccounts'] });
      void queryClient.invalidateQueries({ queryKey: ['financialRecords'] });
    },
  });
}
