import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AsaasApiService, type ConnectAsaasAccountInput } from '../services/asaasApiService';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';

/**
 * Connects the church Asaas account, then refreshes every bank/account state
 * and the church profile so the UI reflects the new integration immediately.
 */
export function useConnectAsaasAccountMutation() {
  const queryClient = useQueryClient();
  const updateChurch = useGloriaStore((state) => state.updateChurch);
  const setAsaasConnect = useAuthStore((state) => state.setAsaasConnect);

  return useMutation({
    mutationFn: (input: ConnectAsaasAccountInput) =>
      AsaasApiService.connect(input),
    onSuccess: async () => {
      updateChurch({ asaasConnect: true });
      setAsaasConnect(true);

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['dashboard', 'bank-accounts'],
        }),
        queryClient.invalidateQueries({ queryKey: ['availabilityAccounts'] }),
        queryClient.invalidateQueries({
          queryKey: ['dashboard', 'availability-accounts'],
        }),
        queryClient.invalidateQueries({ queryKey: ['churchProfile'] }),
      ]);
    },
  });
}
