import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ContributionsApiService,
  type ContributionListFilters,
  type UpdateContributionStatusInput,
} from '../services/contributionsApiService';
import { useAuthStore } from '../store/useAuthStore';

export const CONTRIBUTIONS_QUERY_KEY = ['contributions'] as const;

export function useContributionsQuery(
  filters: ContributionListFilters,
  enabled: boolean = true
) {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: [...CONTRIBUTIONS_QUERY_KEY, filters, token],
    queryFn: () => ContributionsApiService.list(filters),
    enabled: Boolean(token) && enabled,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}

export function useContributionQuery(contributionId: string | null) {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: [...CONTRIBUTIONS_QUERY_KEY, 'detail', contributionId, token],
    queryFn: () => ContributionsApiService.get(contributionId as string),
    enabled: Boolean(token && contributionId),
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
  });
}

export function useUpdateContributionStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateContributionStatusInput) =>
      ContributionsApiService.updateStatus(input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: CONTRIBUTIONS_QUERY_KEY }),
        queryClient.invalidateQueries({
          queryKey: ['dashboard', 'availability-accounts'],
        }),
        queryClient.invalidateQueries({ queryKey: ['availabilityAccounts'] }),
        queryClient.invalidateQueries({ queryKey: ['financialRecords'] }),
        queryClient.invalidateQueries({ queryKey: ['dashboard'] }),
      ]);
    },
  });
}
