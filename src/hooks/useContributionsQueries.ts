import { keepPreviousData, useQuery } from '@tanstack/react-query';
import {
  ContributionsApiService,
  type ContributionListFilters,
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
