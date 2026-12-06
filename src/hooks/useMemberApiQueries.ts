import {
  keepPreviousData,
  type QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  ChurchMember,
  ChurchMemberAllResponse,
  ChurchMemberListParams,
  ChurchMemberListResponse,
  MemberApiService,
  MemberRegistrationLinkResponse,
  UpdateChurchMemberInput,
  UpdateChurchMemberResponse,
} from '../services/memberApiService';
import { useAuthStore } from '../store/useAuthStore';

export const CHURCH_MEMBERS_QUERY_KEY = ['churchMembers'] as const;
export const CHURCH_MEMBERS_LIST_QUERY_KEY = ['churchMembersList'] as const;
export const CHURCH_MEMBERS_PENDING_REVIEW_QUERY_KEY = [
  'churchMembersPendingReview',
] as const;
export const MEMBER_REGISTRATION_LINK_QUERY_KEY = [
  'memberRegistrationLink',
] as const;

/**
 * Hook to fetch all church members from Gloria Finance API (select catalogs).
 * GET /api/v1/church/member/all
 */
export function useChurchMembersQuery(enabled: boolean = true) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<ChurchMember[]>({
    queryKey: [...CHURCH_MEMBERS_QUERY_KEY, churchId, token],
    queryFn: () => MemberApiService.listAll(),
    enabled: Boolean(token) && enabled,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to fetch a paginated page of church members.
 * GET /api/v1/church/member/list
 */
export function useChurchMembersListQuery(
  params: ChurchMemberListParams = {},
  enabled: boolean = true
) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);
  const filters = { ...params, churchId: params.churchId ?? churchId };

  return useQuery<ChurchMemberListResponse>({
    queryKey: [...CHURCH_MEMBERS_LIST_QUERY_KEY, churchId, filters],
    queryFn: () => MemberApiService.list(filters),
    enabled: Boolean(token) && enabled,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}

/**
 * Hook to fetch every member page for filter-accurate search over the directory.
 * Reuses GET /api/v1/church/member/list across pages.
 */
export function useAllChurchMembersQuery(enabled: boolean = true) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<ChurchMemberAllResponse>({
    queryKey: [...CHURCH_MEMBERS_LIST_QUERY_KEY, 'all', churchId],
    queryFn: () => MemberApiService.listAllPages({ churchId }),
    enabled: Boolean(token) && enabled,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}

/**
 * Hook to fetch a paginated page of members awaiting review.
 * GET /api/v1/church/member/pending-review
 */
export function useChurchMembersPendingReviewQuery(
  params: ChurchMemberListParams = {},
  enabled: boolean = true
) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);
  const filters = { ...params, churchId: params.churchId ?? churchId };

  return useQuery<ChurchMemberListResponse>({
    queryKey: [
      ...CHURCH_MEMBERS_PENDING_REVIEW_QUERY_KEY,
      churchId,
      filters,
    ],
    queryFn: () => MemberApiService.listPendingReview(filters),
    enabled: Boolean(token) && enabled,
    staleTime: 0,
    refetchOnWindowFocus: true,
    placeholderData: keepPreviousData,
  });
}

/**
 * Hook to fetch every pending-review page for filter-accurate search.
 * Reuses GET /api/v1/church/member/pending-review across pages.
 */
export function useAllPendingReviewMembersQuery(enabled: boolean = true) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<ChurchMemberAllResponse>({
    queryKey: [...CHURCH_MEMBERS_PENDING_REVIEW_QUERY_KEY, 'all', churchId],
    queryFn: () => MemberApiService.listAllPendingPages({ churchId }),
    enabled: Boolean(token) && enabled,
    staleTime: 0,
    refetchOnWindowFocus: true,
    placeholderData: keepPreviousData,
  });
}

function invalidateMemberQueries(queryClient: QueryClient) {
  void queryClient.invalidateQueries({
    queryKey: CHURCH_MEMBERS_LIST_QUERY_KEY,
  });
  void queryClient.invalidateQueries({
    queryKey: CHURCH_MEMBERS_QUERY_KEY,
  });
  void queryClient.invalidateQueries({
    queryKey: CHURCH_MEMBERS_PENDING_REVIEW_QUERY_KEY,
  });
}

export interface UpdateChurchMemberVariables {
  memberId: string;
  input: UpdateChurchMemberInput;
}

/**
 * Mutation hook to update a member's profile data.
 * PUT /api/v1/church/member/{memberId}
 */
export function useUpdateChurchMemberMutation() {
  const queryClient = useQueryClient();

  return useMutation<
    UpdateChurchMemberResponse,
    Error,
    UpdateChurchMemberVariables
  >({
    mutationFn: ({ memberId, input }) =>
      MemberApiService.update(memberId, input),
    onSuccess: () => invalidateMemberQueries(queryClient),
  });
}

/**
 * Mutation hook to approve a member awaiting review.
 * PATCH /api/v1/church/member/{memberId}/approve
 */
export function useApproveChurchMemberMutation() {
  const queryClient = useQueryClient();

  return useMutation<UpdateChurchMemberResponse, Error, string>({
    mutationFn: (memberId) => MemberApiService.approve(memberId),
    onSuccess: () => invalidateMemberQueries(queryClient),
  });
}

/**
 * Mutation hook to reject and delete a member awaiting review.
 * DELETE /api/v1/church/member/{memberId}/reject
 */
export function useRejectChurchMemberMutation() {
  const queryClient = useQueryClient();

  return useMutation<UpdateChurchMemberResponse, Error, string>({
    mutationFn: (memberId) => MemberApiService.reject(memberId),
    onSuccess: () => invalidateMemberQueries(queryClient),
  });
}

/**
 * Hook to generate/retrieve the public member registration link.
 * GET /api/v1/church/member/registration-link
 */
export function useMemberRegistrationLinkQuery(enabled: boolean = true) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);

  return useQuery<MemberRegistrationLinkResponse>({
    queryKey: [...MEMBER_REGISTRATION_LINK_QUERY_KEY, churchId, token],
    queryFn: () => MemberApiService.getRegistrationLink(),
    enabled: Boolean(token) && enabled,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
}
