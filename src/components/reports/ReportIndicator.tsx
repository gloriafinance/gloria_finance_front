import React from 'react';
import { negativeAmountClass } from '../../lib/formatters';

interface ReportIndicatorProps {
  label: string;
  amount: number;
  formattedValue: string;
  description?: string;
  variant: 'blue' | 'purple' | 'amber' | 'emerald' | 'rose' | 'slate';
  icon: React.ReactNode;
}

const styles = {
  blue: { surface: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800', accent: 'bg-[#239CFF]', label: 'text-[#239CFF] dark:text-blue-400', value: 'text-slate-900 dark:text-white', description: 'text-slate-400 dark:text-slate-400' },
  purple: { surface: 'bg-gradient-to-br from-purple-50 to-indigo-50/60 dark:from-purple-950/50 dark:to-slate-900 border-purple-200 dark:border-purple-900', accent: 'bg-[#462371]', label: 'text-[#462371] dark:text-purple-300', value: 'text-[#462371] dark:text-purple-200', description: 'text-purple-900/80 dark:text-purple-300' },
  emerald: { surface: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800', accent: 'bg-emerald-600', label: 'text-emerald-700 dark:text-emerald-400', value: 'text-slate-900 dark:text-white', description: 'text-slate-400 dark:text-slate-400' },
  rose: { surface: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800', accent: 'bg-rose-600', label: 'text-rose-700 dark:text-rose-400', value: 'text-slate-900 dark:text-white', description: 'text-slate-400 dark:text-slate-400' },
  slate: { surface: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800', accent: 'bg-slate-500', label: 'text-slate-600 dark:text-slate-400', value: 'text-slate-900 dark:text-white', description: 'text-slate-400 dark:text-slate-400' },
  amber: { surface: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800', accent: 'bg-[#FF9E01]', label: 'text-[#FF9E01] dark:text-amber-400', value: 'text-slate-900 dark:text-white', description: 'text-slate-400 dark:text-slate-400' },
};

export const ReportIndicator: React.FC<ReportIndicatorProps> = ({ label, amount, formattedValue, description, variant, icon }) => {
  const style = styles[variant];
  return <div className={`p-5 rounded-2xl border shadow-sm space-y-2 ${style.surface}`}>
    <div className="flex items-start justify-between gap-3">
      <div className="space-y-2 min-w-0">
        <div className={`w-10 h-1 rounded-full ${style.accent}`} />
        <p className={`text-xs font-bold uppercase tracking-wider ${style.label}`}>{label}</p>
      </div>
      <div aria-hidden="true" className={`shrink-0 flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 ${style.label}`}>{icon}</div>
    </div>
    <p className={`text-3xl font-black font-mono tracking-tight tabular-nums ${negativeAmountClass(amount) || style.value}`}>{formattedValue}</p>
    {description && <p className={`text-[11px] ${style.description}`}>{description}</p>}
  </div>;
};
