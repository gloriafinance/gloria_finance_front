import React from 'react';
import { CalendarDays } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { FormField, Input, Select } from '../ui';

interface ReportPeriodFieldsProps {
  idPrefix: string;
  year: number;
  month: number | null;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number | null) => void;
  allMonthsLabel?: string;
}

export const ReportPeriodFields: React.FC<ReportPeriodFieldsProps> = ({
  idPrefix, year, month, onYearChange, onMonthChange, allMonthsLabel,
}) => {
  const { t, currentLang } = useTranslation();
  const months = Array.from({ length: 12 }, (_, index) => {
    const label = new Intl.DateTimeFormat(currentLang, { month: 'long' }).format(new Date(2024, index, 1));
    return { value: index + 1, label: label.charAt(0).toLocaleUpperCase(currentLang) + label.slice(1) };
  });
  const validYear = Number.isInteger(year) && year >= 1901 && year <= 9999;
  const yearError = { 'pt-BR': 'Informe um ano entre 1901 e 9999.', es: 'Indique un año entre 1901 y 9999.', en: 'Enter a year between 1901 and 9999.' }[currentLang];
  const monthOptions = allMonthsLabel ? [{ value: '', label: allMonthsLabel }, ...months] : months;

  return <div className="flex flex-col sm:flex-row sm:items-end gap-3">
    <FormField label={t.dre.month} htmlFor={`${idPrefix}-month`} className="w-full sm:w-44">
      <Select id={`${idPrefix}-month`} sizeVariant="sm" leftIcon={<CalendarDays className="w-3.5 h-3.5" />} value={month ?? ''} options={monthOptions} onChange={(event) => onMonthChange(event.target.value ? Number(event.target.value) : null)} />
    </FormField>
    <FormField label={t.dre.year} htmlFor={`${idPrefix}-year`} className="w-full sm:w-28" error={!validYear ? yearError : undefined}>
      <Input id={`${idPrefix}-year`} type="number" inputMode="numeric" min={1901} max={9999} sizeVariant="sm" value={year || ''} hasError={!validYear} onChange={(event) => onYearChange(Number(event.target.value))} />
    </FormField>
  </div>;
};
