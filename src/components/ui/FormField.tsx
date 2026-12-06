import React from 'react';
import { AlertCircle, HelpCircle } from 'lucide-react';

export interface FormFieldProps {
  label?: string;
  htmlFor?: string;
  required?: boolean;
  error?: string | boolean;
  hint?: string;
  tooltip?: string;
  className?: string;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  htmlFor,
  required = false,
  error,
  hint,
  tooltip,
  className = '',
  children,
}) => {
  const errorMessage = typeof error === 'string' ? error : null;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={htmlFor}
            className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider select-none"
          >
            {label}
            {required && <span className="text-rose-500 ml-1 font-black">*</span>}
          </label>

          {tooltip && (
            <span
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-help"
              title={tooltip}
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
      )}

      {children}

      {hint && !errorMessage && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
          {hint}
        </p>
      )}

      {errorMessage && (
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-500 dark:text-rose-400 animate-fade-in leading-tight">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  );
};
