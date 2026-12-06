import React, { forwardRef } from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
  fullWidth?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ hasError = false, fullWidth = true, className = '', rows = 3, disabled, ...props }, ref) => {
    return (
      <div className={`relative ${fullWidth ? 'w-full' : 'inline-block'}`}>
        <textarea
          ref={ref}
          rows={rows}
          disabled={disabled}
          className={`w-full font-sans transition-all py-2 px-3 text-xs rounded-xl border outline-hidden resize-y ${
            hasError
              ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-700 text-rose-950 dark:text-rose-100 placeholder-rose-300 dark:placeholder-rose-600 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500'
              : 'bg-slate-50/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 hover:border-slate-300 dark:hover:border-slate-600 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-[#462371]/20 dark:focus:ring-purple-400/25 focus:border-[#462371] dark:focus:border-purple-400'
          } disabled:opacity-50 disabled:bg-slate-100 dark:disabled:bg-slate-800/50 disabled:cursor-not-allowed ${className}`}
          {...props}
        />
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
