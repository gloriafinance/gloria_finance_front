import React from 'react';

interface ScheduleEventGridSkeletonProps {
  label: string;
  count?: number;
}

export const ScheduleEventGridSkeleton: React.FC<
  ScheduleEventGridSkeletonProps
> = ({ label, count = 4 }) => {
  return (
    <div className="space-y-4" aria-busy="true" aria-label={label}>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 space-y-4 animate-pulse"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-200 dark:bg-slate-800" />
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
          <div className="h-4 w-full rounded bg-slate-100 dark:bg-slate-800/70" />
        </div>
      ))}
    </div>
  );
};
