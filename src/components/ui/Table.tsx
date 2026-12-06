import React from 'react';

export interface TableContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const TableContainer: React.FC<TableContainerProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden font-sans ${className}`}
      {...props}
    >
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
};

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  children: React.ReactNode;
}

export const Table: React.FC<TableProps> = ({ children, className = '', ...props }) => {
  return (
    <table className={`w-full text-left border-collapse text-xs ${className}`} {...props}>
      {children}
    </table>
  );
};

export interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: React.ReactNode;
}

export const TableHeader: React.FC<TableHeaderProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <thead
      className={`bg-slate-50/80 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-wider select-none ${className}`}
      {...props}
    >
      {children}
    </thead>
  );
};

export interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'center' | 'right';
}

export const TableHead: React.FC<TableHeadProps> = ({
  children,
  align = 'left',
  className = '',
  ...props
}) => {
  const alignClass =
    align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';

  return (
    <th className={`py-3.5 px-4 ${alignClass} font-bold ${className}`} {...props}>
      {children}
    </th>
  );
};

export interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: React.ReactNode;
}

export const TableBody: React.FC<TableBodyProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <tbody className={`divide-y divide-slate-100 dark:divide-slate-800/80 ${className}`} {...props}>
      {children}
    </tbody>
  );
};

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  hoverable?: boolean;
  selected?: boolean;
  isCanceled?: boolean;
}

export const TableRow: React.FC<TableRowProps> = ({
  children,
  hoverable = true,
  selected = false,
  isCanceled = false,
  className = '',
  ...props
}) => {
  return (
    <tr
      className={`transition-colors ${
        hoverable ? 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40' : ''
      } ${selected ? 'bg-purple-50/50 dark:bg-purple-950/30' : ''} ${
        isCanceled ? 'opacity-80 bg-slate-50/50 dark:bg-slate-900/30' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </tr>
  );
};

export interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'center' | 'right';
  nowrap?: boolean;
}

export const TableCell: React.FC<TableCellProps> = ({
  children,
  align = 'left',
  nowrap = false,
  className = '',
  ...props
}) => {
  const alignClass =
    align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';

  return (
    <td
      className={`py-3.5 px-4 ${alignClass} ${nowrap ? 'whitespace-nowrap' : ''} ${className}`}
      {...props}
    >
      {children}
    </td>
  );
};

export interface TableEmptyProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  colSpan?: number;
}

export const TableEmpty: React.FC<TableEmptyProps> = ({
  icon,
  title,
  description,
  action,
  colSpan = 6,
}) => {
  return (
    <tr>
      <td colSpan={colSpan} className="py-14 px-4 text-center">
        <div className="max-w-sm mx-auto space-y-2">
          {icon && (
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 mx-auto flex items-center justify-center mb-2">
              {icon}
            </div>
          )}
          <h4 className="font-bold text-slate-700 dark:text-slate-200 text-xs sm:text-sm">
            {title}
          </h4>
          {description && (
            <p className="text-slate-400 dark:text-slate-500 text-[11px] leading-relaxed">
              {description}
            </p>
          )}
          {action && <div className="pt-2">{action}</div>}
        </div>
      </td>
    </tr>
  );
};

export interface TableSkeletonProps {
  rows?: number;
  cols?: number;
  colSpan?: number;
}

export const TableSkeleton: React.FC<TableSkeletonProps> = ({
  rows = 5,
  cols = 5,
}) => {
  return (
    <>
      {Array.from({ length: rows }).map((_, rIdx) => (
        <tr key={`skel-row-${rIdx}`} className="animate-pulse">
          {Array.from({ length: cols }).map((_, cIdx) => (
            <td key={`skel-col-${cIdx}`} className="py-3.5 px-4">
              <div
                className={`h-4 bg-slate-100 dark:bg-slate-800 rounded-md ${
                  cIdx === 0
                    ? 'w-20'
                    : cIdx === 1
                    ? 'w-48'
                    : cIdx === cols - 1
                    ? 'w-20 mx-auto'
                    : 'w-24 ml-auto'
                }`}
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
};
