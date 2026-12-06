import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AccountPayableApiService,
  AccountPayableFilterParams,
  AccountPayableListResponse,
  CreateAccountPayableInput,
  PayAccountPayableInput,
} from '../services/accountPayableApiService';
import { useAuthStore } from '../store/useAuthStore';

export const ACCOUNTS_PAYABLE_QUERY_KEY = ['accountsPayable'] as const;

/**
 * Hook to fetch the church accounts payable from Gloria Finance API.
 * GET /api/v1/account-payable
 */
export function useAccountsPayableQuery(filters: AccountPayableFilterParams = {}) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<AccountPayableListResponse>({
    queryKey: [...ACCOUNTS_PAYABLE_QUERY_KEY, churchId, filters],
    queryFn: () => AccountPayableApiService.list(filters),
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}

/**
 * Mutation hook to create a new account payable.
 * POST /api/v1/account-payable
 */
export function useCreateAccountPayableMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateAccountPayableInput) =>
      AccountPayableApiService.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ACCOUNTS_PAYABLE_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      void queryClient.invalidateQueries({ queryKey: ['financialRecords'] });
      void queryClient.invalidateQueries({ queryKey: ['purchases'] });
    },
  });
}

/**
 * Mutation hook to pay one or more installments of an account payable.
 * POST /api/v1/account-payable/pay
 */
export function usePayAccountPayableMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: PayAccountPayableInput) =>
      AccountPayableApiService.pay(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ACCOUNTS_PAYABLE_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      void queryClient.invalidateQueries({ queryKey: ['financialRecords'] });
      void queryClient.invalidateQueries({ queryKey: ['purchases'] });
    },
  });
}
