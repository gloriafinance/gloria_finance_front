import React from 'react';

interface MemberGridSkeletonProps {
  label: string;
  count?: number;
}

export const MemberGridSkeleton: React.FC<MemberGridSkeletonProps> = ({
  label,
  count = 8,
}) => {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      aria-busy="true"
      aria-label={label}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 space-y-4 animate-pulse"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-slate-200 dark:bg-slate-800" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-2.5 w-1/2 rounded bg-slate-100 dark:bg-slate-800/70" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-2.5 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
            <div className="h-2.5 w-5/6 rounded bg-slate-100 dark:bg-slate-800/70" />
            <div className="h-2.5 w-3/4 rounded bg-slate-100 dark:bg-slate-800/70" />
          </div>
          <div className="h-8 rounded-xl bg-slate-100 dark:bg-slate-800/70" />
        </div>
      ))}
    </div>
  );
};
