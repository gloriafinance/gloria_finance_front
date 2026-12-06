import React, { useState } from 'react';
import { DreReportView } from '../components/DreReportView';
import { useDreReportQuery } from '../hooks/useDreReportQuery';
import { useDrePdfEmailMutation } from '../hooks/useDrePdfEmailMutation';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';

export const DreReportPage: React.FC = () => {
  const church = useGloriaStore((s) => s.church);
  const sessionChurchId = useAuthStore((s) => s.churchSession?.churchId);

  const churchId = sessionChurchId || church?.id || '';
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [month, setMonth] = useState(() => new Date().getMonth() + 1);

  const {
    data: summaries = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useDreReportQuery(churchId, year, month);

  const pdfEmailMutation = useDrePdfEmailMutation();

  const handleYearChange = (nextYear: number) => {
    pdfEmailMutation.reset();
    setYear(nextYear);
  };

  const handleMonthChange = (nextMonth: number) => {
    pdfEmailMutation.reset();
    setMonth(nextMonth);
  };

  return (
    <DreReportView
      summaries={summaries}
      year={year}
      month={month}
      onYearChange={handleYearChange}
      onMonthChange={handleMonthChange}
      isLoading={isLoading}
      isError={isError}
      error={error}
      onRetry={() => {
        void refetch();
      }}
      isSendingPdfEmail={pdfEmailMutation.isPending}
      isPdfEmailSent={pdfEmailMutation.isSuccess}
      pdfEmailError={pdfEmailMutation.error}
      onSendPdfEmail={() => {
        if (Number.isInteger(year) && year >= 1901 && year <= 9999) {
          pdfEmailMutation.mutate({ churchId, year, month });
        }
      }}
    />
  );
};
