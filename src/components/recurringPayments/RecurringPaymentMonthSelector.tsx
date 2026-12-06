import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { Button } from '../ui';
import { competenceLabel } from './recurringPaymentMonth';

interface RecurringPaymentMonthSelectorProps {
  competence: string;
  onPrevious: () => void;
  onNext: () => void;
}

export const RecurringPaymentMonthSelector: React.FC<
  RecurringPaymentMonthSelectorProps
> = ({ competence, onPrevious, onNext }) => {
  const { t, currentLang } = useTranslation();
  const tr = t.recurringPayments;
  const monthLabel = competenceLabel(competence, currentLang);
  const displayMonth =
    monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-2xs px-4 py-3 flex items-center justify-between gap-3 font-sans">
      <Button
        variant="outline"
        size="sm"
        icon={<ChevronLeft className="w-4 h-4" />}
        onClick={onPrevious}
        title={tr.monthPrev}
        aria-label={tr.monthPrev}
      />

      <div className="text-center min-w-0">
        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {tr.monthCompetenceLabel}
        </span>
        <span className="block text-sm font-black text-slate-900 dark:text-white truncate">
          {displayMonth}
        </span>
      </div>

      <Button
        variant="outline"
        size="sm"
        icon={<ChevronRight className="w-4 h-4" />}
        onClick={onNext}
        title={tr.monthNext}
        aria-label={tr.monthNext}
      />
    </div>
  );
};
