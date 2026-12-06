import React from 'react';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  className = '',
}) => {
  return (
    <div className={`py-12 px-4 text-center max-w-md mx-auto space-y-3 font-sans ${className}`}>
      {icon && (
        <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/50 text-[#462371] dark:text-purple-300 mx-auto flex items-center justify-center shadow-2xs">
          {icon}
        </div>
      )}
      <div className="space-y-1">
        <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
          {title}
        </h4>
        {description && (
          <p className="text-slate-400 dark:text-slate-500 text-xs leading-relaxed max-w-sm mx-auto">
            {description}
          </p>
        )}
      </div>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
};
