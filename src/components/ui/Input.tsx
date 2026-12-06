import React, { forwardRef } from 'react';
import { X } from 'lucide-react';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  sizeVariant?: InputSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  hasError?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  fullWidth?: boolean;
}

const sizeClasses: Record<InputSize, { container: string; input: string; leftPadding: string; rightPadding: string }> = {
  sm: {
    container: 'h-8',
    input: 'py-1 px-2.5 text-xs rounded-lg',
    leftPadding: 'pl-8',
    rightPadding: 'pr-8',
  },
  md: {
    container: 'h-10',
    input: 'py-2 px-3 text-xs rounded-xl',
    leftPadding: 'pl-9',
    rightPadding: 'pr-9',
  },
  lg: {
    container: 'h-12',
    input: 'py-2.5 px-3.5 text-sm rounded-xl',
    leftPadding: 'pl-11',
    rightPadding: 'pr-11',
  },
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      sizeVariant = 'md',
      leftIcon,
      rightIcon,
      hasError = false,
      clearable = false,
      onClear,
      fullWidth = true,
      className = '',
      value,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeConfig = sizeClasses[sizeVariant];
    const showClearButton = clearable && Boolean(value) && !disabled;

    return (
      <div className={`relative ${fullWidth ? 'w-full' : 'inline-block'}`}>
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          value={value}
          disabled={disabled}
          className={`w-full font-sans transition-all border outline-hidden ${sizeConfig.input} ${
            leftIcon ? sizeConfig.leftPadding : ''
          } ${rightIcon || showClearButton ? sizeConfig.rightPadding : ''} ${
            hasError
              ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-700 text-rose-950 dark:text-rose-100 placeholder-rose-300 dark:placeholder-rose-600 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500'
              : 'bg-slate-50/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-[#462371]/20 dark:focus:ring-purple-400/25 focus:border-[#462371] dark:focus:border-purple-400'
          } disabled:opacity-50 disabled:bg-slate-100 dark:disabled:bg-slate-800/50 disabled:cursor-not-allowed ${className}`}
          {...props}
        />

        {showClearButton ? (
          <button
            type="button"
            onClick={onClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
            title="Limpar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : rightIcon ? (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
            {rightIcon}
          </div>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
