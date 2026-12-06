import React from 'react';

export type BadgeVariant =
  | 'purple'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'
  | 'outline';

export type BadgeSize = 'xs' | 'sm' | 'md';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  purple:
    'bg-purple-50 dark:bg-purple-950/60 text-[#462371] dark:text-purple-300 border border-purple-200 dark:border-purple-800',
  success:
    'bg-[#3bd501]/15 dark:bg-[#3bd501]/25 text-[#1e6b00] dark:text-[#52e817] border border-[#3bd501]/30 dark:border-[#3bd501]/40',
  warning:
    'bg-[#FF9E01]/15 dark:bg-[#FF9E01]/25 text-[#9e6200] dark:text-[#ffb333] border border-[#FF9E01]/30 dark:border-[#FF9E01]/40',
  danger:
    'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800',
  info:
    'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800',
  neutral:
    'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700',
  outline:
    'bg-transparent text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700',
};

const sizeStyles: Record<BadgeSize, string> = {
  xs: 'px-2 py-0.5 text-[9px] gap-1',
  sm: 'px-2.5 py-0.5 text-[10px] gap-1',
  md: 'px-3 py-1 text-xs gap-1.5',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
  icon,
  className = '',
  ...props
}) => {
  return (
    <span
      className={`inline-flex items-center rounded-full font-bold uppercase tracking-wider select-none ${
        variantStyles[variant]
      } ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
