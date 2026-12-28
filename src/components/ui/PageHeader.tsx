import React from "react";
import { Button, type ButtonProps } from "./Button";

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  count?: number | string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  count,
  icon,
  actions,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col md:flex-row md:flex-wrap items-start md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs font-sans ${className}`}
    >
      <div className="min-w-0 max-w-full space-y-1">
        {eyebrow && (
          <span className="text-xs font-bold text-[#462371] dark:text-purple-400 uppercase tracking-wider block">
            {eyebrow}
          </span>
        )}
        <div className="flex items-center gap-2.5 flex-wrap">
          {icon && (
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-[#462371] dark:text-purple-300 flex items-center justify-center shrink-0">
              {icon}
            </div>
          )}
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {title}
          </h1>
          {count !== undefined && (
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-mono font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              {count}
            </span>
          )}
        </div>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex items-center gap-2.5 w-full md:w-auto min-w-0 max-w-full shrink-0 flex-wrap">
          {actions}
        </div>
      )}
    </div>
  );
};

export type PageHeaderActionProps = Omit<ButtonProps, "size">;

/**
 * Standard action for PageHeader. Keeps every view header button at size="md".
 */
export const PageHeaderAction: React.FC<PageHeaderActionProps> = (props) => (
  <Button size="md" {...props} />
);
