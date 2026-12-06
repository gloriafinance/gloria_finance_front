import React from 'react';

const SkeletonBlock: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`rounded-lg bg-slate-200/70 dark:bg-slate-800/80 ${className}`}
  />
);

const SkeletonCard: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div
    className={`bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs animate-pulse ${className}`}
  >
    {children}
  </div>
);

export const DashboardSkeleton: React.FC = () => {
  return (
    <div
      className="space-y-6 font-sans"
      role="status"
      aria-live="polite"
      aria-label="Cargando panel ejecutivo"
    >
      <span className="sr-only">Cargando panel ejecutivo...</span>

      {/* KPI grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((item) => (
          <SkeletonCard key={item} className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 space-y-2">
                <SkeletonBlock className="h-3 w-24" />
                <SkeletonBlock className="h-7 w-32" />
                <SkeletonBlock className="h-3 w-40" />
              </div>
              <SkeletonBlock className="h-11 w-11 rounded-2xl" />
            </div>
            <SkeletonBlock className="h-3 w-full" />
          </SkeletonCard>
        ))}
      </div>

      {/* Payables & receivables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {[0, 1].map((item) => (
          <SkeletonCard key={item} className="space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <div className="space-y-2">
                <SkeletonBlock className="h-4 w-40" />
                <SkeletonBlock className="h-3 w-56" />
              </div>
              <SkeletonBlock className="h-5 w-16 rounded-full" />
            </div>
            <SkeletonBlock className="h-14 rounded-xl" />
            <div className="space-y-2">
              {[0, 1, 2].map((row) => (
                <SkeletonBlock key={row} className="h-12 rounded-xl" />
              ))}
            </div>
            <SkeletonBlock className="h-9 rounded-xl" />
          </SkeletonCard>
        ))}
      </div>

      {/* Financial charts */}
      <SkeletonCard className="space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/80 pb-3">
          <div className="space-y-2">
            <SkeletonBlock className="h-4 w-56" />
            <SkeletonBlock className="h-3 w-72" />
          </div>
          <SkeletonBlock className="h-8 w-48 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[0, 1, 2].map((item) => (
            <SkeletonBlock key={item} className="h-16 rounded-xl" />
          ))}
        </div>
        <SkeletonBlock className="h-56 rounded-xl" />
      </SkeletonCard>

      {/* Availability accounts */}
      <SkeletonCard className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/80 pb-3">
          <div className="space-y-2">
            <SkeletonBlock className="h-4 w-56" />
            <SkeletonBlock className="h-3 w-72" />
          </div>
          <div className="flex gap-2">
            <SkeletonBlock className="h-7 w-28 rounded-xl" />
            <SkeletonBlock className="h-7 w-28 rounded-xl" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {[0, 1, 2, 3].map((item) => (
            <SkeletonBlock key={item} className="h-24 rounded-xl" />
          ))}
        </div>
      </SkeletonCard>

      {/* Recent ledger */}
      <SkeletonCard className="space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800/80 pb-3">
          <div className="space-y-2">
            <SkeletonBlock className="h-4 w-48" />
            <SkeletonBlock className="h-3 w-64" />
          </div>
          <SkeletonBlock className="h-6 w-24 rounded-lg" />
        </div>
        <div className="space-y-2">
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <SkeletonBlock key={row} className="h-12 rounded-xl" />
          ))}
        </div>
      </SkeletonCard>
    </div>
  );
};
