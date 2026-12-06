import React from 'react';

export interface FilterCardProps {
  children: React.ReactNode;
  className?: string;
}

export const FilterCard: React.FC<FilterCardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs font-sans ${className}`}
    >
      {children}
    </div>
  );
};
