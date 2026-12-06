import React, { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  sizeVariant?: SelectSize;
  leftIcon?: React.ReactNode;
  hasError?: boolean;
  options?: SelectOption[];
  fullWidth?: boolean;
}

const sizeClasses: Record<SelectSize, { select: string; leftPadding: string }> = {
  sm: {
    select: 'py-1 pl-2.5 pr-8 text-xs rounded-lg',
    leftPadding: 'pl-8',
  },
  md: {
    select: 'py-2 pl-3 pr-9 text-xs rounded-xl',
    leftPadding: 'pl-9',
  },
  lg: {
    select: 'py-2.5 pl-3.5 pr-10 text-sm rounded-xl',
    leftPadding: 'pl-11',
  },
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      sizeVariant = 'md',
      leftIcon,
      hasError = false,
      options,
      fullWidth = true,
      className = '',
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeConfig = sizeClasses[sizeVariant];

    return (
      <div className={`relative ${fullWidth ? 'w-full' : 'inline-block'}`}>
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
            {leftIcon}
          </div>
        )}

        <select
          ref={ref}
          disabled={disabled}
          className={`w-full font-sans transition-all appearance-none cursor-pointer border outline-hidden ${sizeConfig.select} ${
            leftIcon ? sizeConfig.leftPadding : ''
          } ${
            hasError
              ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-700 text-rose-950 dark:text-rose-100 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500'
              : 'bg-slate-50/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-[#462371]/20 dark:focus:ring-purple-400/25 focus:border-[#462371] dark:focus:border-purple-400'
          } disabled:opacity-50 disabled:bg-slate-100 dark:disabled:bg-slate-800/50 disabled:cursor-not-allowed ${className}`}
          {...props}
        >
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>

        <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
          <ChevronDown className="w-4 h-4 stroke-[2.5]" />
        </div>
      </div>
    );
  }
);

Select.displayName = 'Select';
