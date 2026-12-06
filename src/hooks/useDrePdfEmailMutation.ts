import { useMutation } from '@tanstack/react-query';
import { DreReportApiService } from '../services/dreReportApiService';

export interface DrePdfEmailInput {
  churchId: string;
  year: number;
  month: number;
}

export function useDrePdfEmailMutation() {
  return useMutation({
    mutationFn: ({ churchId, year, month }: DrePdfEmailInput) =>
      DreReportApiService.requestPdfEmail(churchId, year, month),
  });
}
