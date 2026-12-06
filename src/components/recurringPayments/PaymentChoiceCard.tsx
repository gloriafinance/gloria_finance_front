import React from 'react';
import { ChevronRight } from 'lucide-react';

interface PaymentChoiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

export const PaymentChoiceCard: React.FC<PaymentChoiceCardProps> = ({
  icon,
  title,
  description,
  onClick,
}) => (
  <div
    role="button"
    tabIndex={0}
    onClick={onClick}
    onKeyDown={(event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onClick();
      }
    }}
    className="flex items-center gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer transition-all hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xs focus:outline-none"
  >
    <div className="w-9 h-9 flex items-center justify-center shrink-0 text-blue-600 dark:text-blue-400">
      {icon}
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-bold text-slate-900 dark:text-white">
        {title}
      </p>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
        {description}
      </p>
    </div>
    <ChevronRight className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
  </div>
);
