import React from 'react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'outline'
  | 'ghost';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  rounded?: 'default' | 'pill';
  isLoading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#462371] hover:bg-[#321856] active:bg-[#321856] text-white shadow-xs shadow-purple-950/20 border border-transparent focus:ring-[#462371]',
  secondary:
    'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700 shadow-2xs font-semibold focus:ring-slate-300',
  success:
    'bg-[#3bd501] hover:bg-[#32b901] active:bg-[#2ca301] text-slate-900 font-bold shadow-xs border border-transparent focus:ring-[#3bd501]',
  warning:
    'bg-[#FF9E01] hover:bg-[#e68e00] active:bg-[#cc7e00] text-slate-950 font-bold shadow-xs border border-transparent focus:ring-[#FF9E01]',
  danger:
    'bg-rose-600 hover:bg-rose-700 text-white shadow-xs shadow-rose-950/20 border border-transparent focus:ring-rose-400',
  info:
    'bg-blue-600 hover:bg-blue-700 text-white shadow-xs shadow-blue-950/20 border border-transparent focus:ring-blue-400',
  outline:
    'bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-50 hover:bg-slate-100/80 dark:hover:bg-slate-600 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500 shadow-2xs font-semibold focus:ring-slate-300 active:bg-slate-100',
  ghost:
    'bg-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white border border-transparent focus:ring-slate-300',
};

const sizeStyles: Record<ButtonSize, string> = {
  xs: 'px-2.5 py-1 text-[11px] gap-1',
  sm: 'px-3 py-1.5 text-xs gap-1.5 font-semibold',
  md: 'px-4 py-2.5 text-xs gap-2 font-bold',
  lg: 'px-5 py-3 text-sm gap-2.5 font-bold',
};

const roundedStyles: Record<'default' | 'pill', Record<ButtonSize, string>> = {
  default: {
    xs: 'rounded-lg',
    sm: 'rounded-xl',
    md: 'rounded-xl',
    lg: 'rounded-2xl',
  },
  pill: {
    xs: 'rounded-full',
    sm: 'rounded-full',
    md: 'rounded-full',
    lg: 'rounded-full',
  },
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  rounded = 'default',
  isLoading = false,
  icon,
  iconPosition = 'left',
  rightIcon,
  fullWidth = false,
  disabled,
  className = '',
  type = 'button',
  ...props
}) => {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`inline-flex items-center justify-center transition-all duration-150 select-none focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.99] whitespace-nowrap ${
        variantStyles[variant]
      } ${sizeStyles[size]} ${roundedStyles[rounded][size]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          {children && <span className="inline-flex items-center gap-1.5 shrink-0">{children}</span>}
        </>
      ) : (
        <>
          {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
          {children && <span className="inline-flex items-center gap-1.5 shrink-0">{children}</span>}
          {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </>
      )}
    </button>
  );
};
