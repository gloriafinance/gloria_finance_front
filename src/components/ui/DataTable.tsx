import React from 'react';
import { Pagination, PaginationProps } from './Pagination';

export interface DataTableToolbarProps {
  children: React.ReactNode;
  className?: string;
}

export const DataTableToolbar: React.FC<DataTableToolbarProps> = ({
  children,
  className = '',
}) => {
  return (
    <div
      className={`p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 ${className}`}
    >
      {children}
    </div>
  );
};

export interface DataTablePaginationProps extends PaginationProps {
  containerClassName?: string;
}

export const DataTablePagination: React.FC<DataTablePaginationProps> = ({
  containerClassName = '',
  ...props
}) => {
  return (
    <div
      className={`border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 shrink-0 ${containerClassName}`}
    >
      <Pagination {...props} />
    </div>
  );
};

export interface DataTableProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  toolbar?: React.ReactNode;
  pagination?: React.ReactNode;
  className?: string;
}

export interface DataTableComponent extends React.FC<DataTableProps> {
  Toolbar: typeof DataTableToolbar;
  Pagination: typeof DataTablePagination;
}

export const DataTable: DataTableComponent = ({
  children,
  toolbar,
  pagination,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs overflow-hidden font-sans flex flex-col transition-colors ${className}`}
      {...props}
    >
      {toolbar && (
        <DataTableToolbar>{toolbar}</DataTableToolbar>
      )}

      <div className="overflow-x-auto flex-1">{children}</div>

      {pagination}
    </div>
  );
};

DataTable.Toolbar = DataTableToolbar;
DataTable.Pagination = DataTablePagination;
