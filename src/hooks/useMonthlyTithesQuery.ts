import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../store/useAuthStore';
import { MonthlyTithesApiService } from '../services/monthlyTithesApiService';

export function useMonthlyTithesQuery(churchId: string, year: number, month: number) {
  const token = useAuthStore((state) => state.token);
  return useQuery({
    queryKey: ['reports', 'monthlyTithes', churchId, year, month, token],
    queryFn: () => MonthlyTithesApiService.getReport(churchId, year, month),
    enabled: Boolean(token && churchId && Number.isInteger(year) && year >= 1901 && year <= 9999 && Number.isInteger(month) && month >= 1 && month <= 12),
    retry: false,
  });
}
