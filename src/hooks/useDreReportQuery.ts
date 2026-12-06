import { useQuery } from '@tanstack/react-query';
import {
  DreReportApiService,
  type ApiDreSummaryBySymbol,
} from '../services/dreReportApiService';
import { useAuthStore } from '../store/useAuthStore';

export function useDreReportQuery(
  churchId: string,
  year: number,
  month: number
) {
  const token = useAuthStore((s) => s.token);

  return useQuery<ApiDreSummaryBySymbol[]>({
    queryKey: ['reports', 'dre', churchId, year, month, token],
    queryFn: () => DreReportApiService.getReport(churchId, year, month),
    enabled: Boolean(
      churchId && token && Number.isInteger(year) && year >= 1901 && year <= 9999 && month >= 1 && month <= 12
    ),
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
}
