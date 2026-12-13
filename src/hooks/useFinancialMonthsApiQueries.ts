import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';
import {
  FinancialMonthsApiService,
  type FinancialMonthAction,
  type FinancialMonthApiRecord,
} from '../services/financialMonthsApiService';

export interface ToggleFinancialMonthInput {
  action: FinancialMonthAction;
  month: number;
  year: number;
}

export function useFinancialMonthsQuery(year: number) {
  const token = useAuthStore((state) => state.token);
  const churchSessionId = useAuthStore((state) => state.churchSession?.churchId);
  const churchId = useGloriaStore((state) => state.church.id);
  const activeChurchId = churchSessionId || churchId;

  return useQuery<FinancialMonthApiRecord[]>({
    queryKey: ['financialMonths', activeChurchId, year],
    queryFn: () => FinancialMonthsApiService.getFinancialMonths(year),
    enabled: Boolean(token && activeChurchId),
  });
}

export function useToggleFinancialMonthMutation(year: number) {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const churchSessionId = useAuthStore((state) => state.churchSession?.churchId);
  const churchId = useGloriaStore((state) => state.church.id);
  const currentUserName = useAuthStore((state) => state.currentUser.name);
  const activeChurchId = churchSessionId || churchId;

  return useMutation({
    mutationFn: async (input: ToggleFinancialMonthInput) => {
      if (!token || !activeChurchId) {
        throw new Error('No hay una iglesia activa para actualizar el mes financiero.');
      }

      return FinancialMonthsApiService.updateFinancialMonth({
        ...input,
        churchId: activeChurchId,
        closedBy: currentUserName || 'Usuario autenticado',
      });
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['financialMonths', activeChurchId, year],
      });
    },
  });
}
