import { useQuery } from '@tanstack/react-query';
import { ChurchApiService } from '../services/churchApiService';
import type { ChurchProfile } from '../services/churchApiService';
import { useAuthStore } from '../store/useAuthStore';

export const CHURCH_PROFILE_QUERY_KEY = ['churchProfile'] as const;

/**
 * Fetches the authenticated church profile from Gloria Finance API.
 * GET /api/v1/church/{churchId}
 */
export function useChurchProfileQuery() {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<ChurchProfile>({
    queryKey: [...CHURCH_PROFILE_QUERY_KEY, churchId, token],
    queryFn: () => ChurchApiService.getById(churchId as string),
    enabled: Boolean(token && churchId),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
}
