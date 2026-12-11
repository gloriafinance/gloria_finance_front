import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BankApiService, type CreateBankInput } from '../services/bankApiService';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';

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
