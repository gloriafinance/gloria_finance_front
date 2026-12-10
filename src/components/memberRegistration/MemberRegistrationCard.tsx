import React from 'react';

interface MemberRegistrationCardProps {
  children: React.ReactNode;
  className?: string;
}

/** White elevated surface shared by the form and the page states. */
export const MemberRegistrationCard: React.FC<
  MemberRegistrationCardProps
> = ({ children, className = '' }) => {
  return (
    <div
      className={`rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
};
