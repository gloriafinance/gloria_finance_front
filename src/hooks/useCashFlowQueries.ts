import { useMutation, useQuery } from '@tanstack/react-query';
import { CashFlowApiService, CashFlowExportFormat, CashFlowFilters } from '../services/cashFlowApiService';
import { useAuthStore } from '../store/useAuthStore';

export function useCashFlowReportQuery(filters: CashFlowFilters, valid: boolean) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);
  return useQuery({ queryKey: ['cashFlow', churchId, token, filters], queryFn: () => CashFlowApiService.report(filters), enabled: Boolean(token && churchId && valid), retry: false });
}
export function useCashFlowDetailsQuery(filters: CashFlowFilters | null) {
  const token = useAuthStore((s) => s.token);
  const churchId = useAuthStore((s) => s.churchSession?.churchId);
  return useQuery({ queryKey: ['cashFlowDetails', churchId, token, filters], queryFn: () => CashFlowApiService.details(filters!), enabled: Boolean(token && churchId && filters), retry: false });
}

export function useCashFlowExportMutation() {
  return useMutation({
    mutationFn: ({ filters, format }: { filters: CashFlowFilters; format: CashFlowExportFormat }) => CashFlowApiService.export(filters, format),
    retry: false,
  });
}
