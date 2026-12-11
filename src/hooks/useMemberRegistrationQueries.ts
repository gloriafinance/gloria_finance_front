import { useMutation, useQuery } from '@tanstack/react-query';
import {
  MemberRegistrationApiService,
  MemberRegistrationInput,
  PublicChurchInfo,
} from '../services/memberRegistrationApiService';

export const PUBLIC_MEMBER_REGISTRATION_CHURCH_QUERY_KEY = [
  'publicMemberRegistrationChurch',
] as const;

/**
 * Loads the church behind a public registration link.
 * A 404 (invalid/expired token) is not retried.
 */
export function usePublicChurchInfoQuery(token: string | undefined) {
  return useQuery<PublicChurchInfo>({
    queryKey: [...PUBLIC_MEMBER_REGISTRATION_CHURCH_QUERY_KEY, token],
    queryFn: () => MemberRegistrationApiService.getChurchInfo(token as string),
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    retry: (failureCount, error) => {
      const status = (error as { status?: number } | null)?.status;
      if (status && status >= 400 && status < 500) return false;
      return failureCount < 2;
    },
  });
}

export interface SubmitMemberRegistrationVariables {
  token: string;
  input: MemberRegistrationInput;
  photo: File;
}

/** Uploads the photo and submits the public registration in one mutation. */
export function useSubmitMemberRegistrationMutation() {
  return useMutation({
    mutationFn: ({ token, input, photo }: SubmitMemberRegistrationVariables) =>
      MemberRegistrationApiService.register(token, input, photo),
    retry: false,
  });
}
