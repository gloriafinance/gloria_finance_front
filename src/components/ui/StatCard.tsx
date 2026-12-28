import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export type StatVariant = 'amber' | 'emerald' | 'blue' | 'purple' | 'slate' | 'rose';

export interface StatCardProps {
  label: string;
  value: string | number;
  valueClassName?: string;
  subtitle?: string;
  subtitleHighlight?: boolean;
  icon: React.ReactNode;
  variant?: StatVariant;
  trend?: {
    value: string | number;
    isPositive?: boolean;
    label?: string;
  };
  footer?: React.ReactNode;
  className?: string;
}

const variantStyles: Record<
  StatVariant,
  { labelText: string; valueText: string; iconBg: string; iconText: string }
> = {
  amber: {
    labelText: 'text-[#FF9E01] dark:text-[#ffb333]',
    valueText: 'text-[#321856] dark:text-amber-100',
    iconBg: 'bg-[#FF9E01]/10 dark:bg-[#FF9E01]/20',
    iconText: 'text-[#FF9E01] dark:text-[#ffb333]',
  },
  emerald: {
    labelText: 'text-emerald-700 dark:text-emerald-400',
    valueText: 'text-emerald-950 dark:text-emerald-100',
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/60',
    iconText: 'text-emerald-600 dark:text-emerald-400',
  },
  blue: {
    labelText: 'text-blue-700 dark:text-blue-400',
    valueText: 'text-blue-950 dark:text-blue-100',
    iconBg: 'bg-blue-50 dark:bg-blue-950/60',
    iconText: 'text-blue-600 dark:text-blue-400',
  },
  purple: {
    labelText: 'text-[#462371] dark:text-purple-400',
    valueText: 'text-purple-950 dark:text-purple-100',
    iconBg: 'bg-purple-50 dark:bg-purple-950/60',
    iconText: 'text-[#462371] dark:text-purple-400',
  },
  rose: {
    labelText: 'text-rose-700 dark:text-rose-400',
    valueText: 'text-rose-950 dark:text-rose-100',
    iconBg: 'bg-rose-50 dark:bg-rose-950/60',
    iconText: 'text-rose-600 dark:text-rose-400',
  },
  slate: {
    labelText: 'text-slate-600 dark:text-slate-400',
    valueText: 'text-slate-900 dark:text-white',
    iconBg: 'bg-slate-100 dark:bg-slate-800',
    iconText: 'text-slate-600 dark:text-slate-300',
  },
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  valueClassName,
  subtitle,
  subtitleHighlight = false,
  icon,
  variant = 'slate',
  trend,
  footer,
  className = '',
}) => {
  const styles = variantStyles[variant];

  return (
    <div
      className={`bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs min-w-0 flex flex-col justify-between space-y-3 font-sans ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 min-w-0 flex-[1_1_10rem]">
          <span
            className={`text-[10px] font-bold uppercase tracking-wider block break-words ${styles.labelText}`}
          >
            {label}
          </span>
          <div
            className={`text-xl sm:text-2xl font-black font-mono tracking-tight [overflow-wrap:anywhere] ${valueClassName || styles.valueText}`}
          >
            {value}
          </div>
          {subtitle && (
            <span
              className={`text-[11px] block break-words ${
                subtitleHighlight
                  ? `${styles.iconText} font-semibold`
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {subtitle}
            </span>
          )}

          {trend && (
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-xs">
              <span
                className={`inline-flex items-center gap-0.5 font-bold ${
                  trend.isPositive
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {trend.isPositive ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                <span>
                  {trend.isPositive ? '+' : ''}
                  {trend.value}
                </span>
              </span>
              {trend.label && (
                <span className="text-[11px] text-slate-400 dark:text-slate-500 break-words">
                  {trend.label}
                </span>
              )}
            </div>
          )}
        </div>

        <div
          className={`p-3 rounded-2xl ml-auto shrink-0 flex items-center justify-center ${styles.iconBg} ${styles.iconText}`}
        >
          {icon}
        </div>
      </div>

      {footer && (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[11px] text-slate-400 dark:text-slate-500">
          {footer}
        </div>
      )}
    </div>
  );
};

export interface StatGridProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
  className?: string;
}

export const StatGrid: React.FC<StatGridProps> = ({
  children,
  columns = 4,
  className = '',
}) => {
  const colClass =
    columns === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : columns === 3
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return <div className={`grid ${colClass} gap-4 text-xs ${className}`}>{children}</div>;
};