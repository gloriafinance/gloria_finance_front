import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../store/useAuthStore';
import { IncomeStatementApiService } from '../services/incomeStatementApiService';

export function useIncomeStatementQuery(churchId: string, year: number, month?: number) {
  const token = useAuthStore((state) => state.token);
  return useQuery({
    queryKey: ['reports', 'incomeStatement', churchId, year, month, token],
    queryFn: () => IncomeStatementApiService.getReport(churchId, year, month),
    enabled: Boolean(token && churchId && Number.isInteger(year) && year >= 1901 && year <= 9999 && (month === undefined || (month >= 1 && month <= 12))),
    retry: false,
  });
}
