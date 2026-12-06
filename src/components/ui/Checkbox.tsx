import React, { forwardRef } from 'react';
import { Check } from 'lucide-react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  description?: string;
  hasError?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, hasError = false, disabled, className = '', id, checked, ...props }, ref) => {
    return (
      <label
        htmlFor={id}
        className={`inline-flex items-start gap-2.5 cursor-pointer select-none group ${
          disabled ? 'opacity-50 cursor-not-allowed' : ''
        } ${className}`}
      >
        <div className="relative flex items-center justify-center shrink-0 mt-0.5">
          <input
            id={id}
            ref={ref}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            className="peer sr-only"
            {...props}
          />
          <div
            className={`w-4 h-4 rounded-md border transition-all flex items-center justify-center ${
              hasError
                ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/30'
                : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 hover:border-slate-400'
            } peer-checked:bg-[#462371] peer-checked:border-[#462371] peer-focus-visible:ring-2 peer-focus-visible:ring-[#462371]/30`}
          >
            <Check
              className={`w-3 h-3 text-white stroke-[3] transition-transform ${
                checked ? 'scale-100' : 'scale-0'
              }`}
            />
          </div>
        </div>

        {(label || description) && (
          <div className="text-left leading-tight">
            {label && (
              <span className="block text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                {label}
              </span>
            )}
            {description && (
              <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {description}
              </span>
            )}
          </div>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
