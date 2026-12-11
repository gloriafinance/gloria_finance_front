import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { BRAZILIAN_BANKS } from '../lib/brazilianBanks';
import { BankApiService, type CreateBankInput } from '../services/bankApiService';
import { fetchBrazilianBanks } from '../services/brazilianBanksApiService';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';

/** Public Brazilian bank catalog, with a local fallback for offline/API errors. */
export function useBrazilianBanksQuery() {
  return useQuery({
    queryKey: ['brazilian-banks'],
    queryFn: fetchBrazilianBanks,
    placeholderData: BRAZILIAN_BANKS,
    staleTime: 1000 * 60 * 60 * 24,
    gcTime: 1000 * 60 * 60 * 24 * 7,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}

/**
 * Registers a bank in the banking module. The returned bankId is the `source`
 * required when creating a BANK availability account.
 */
export function useCreateBankMutation() {
  const queryClient = useQueryClient();
  const localChurch = useGloriaStore((state) => state.church);
  const sessionChurchId = useAuthStore((state) => state.churchSession?.churchId);

  return useMutation({
    mutationFn: async (input: CreateBankInput) => {
      const churchId = sessionChurchId || localChurch?.id || '';
      if (!churchId) throw new Error('CHURCH_ID_MISSING');
      return BankApiService.create(input, churchId);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['dashboard', 'bank-accounts'],
      });
    },
  });
}
