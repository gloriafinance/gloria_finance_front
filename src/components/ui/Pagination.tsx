import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { Select } from './Select';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange?: (limit: number) => void;
  itemsLabel?: string;
  pageLabel?: string;
  perPageLabel?: string;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  itemsLabel = 'registros',
  pageLabel = 'Página',
  perPageLabel = 'Registros por página:',
  className = '',
}) => {
  const safeTotalPages = Math.max(1, totalPages);
  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < safeTotalPages;

  return (
    <div
      className={`flex flex-col sm:flex-row flex-wrap items-center justify-between gap-3 sm:gap-4 py-3 px-4 text-xs font-sans text-slate-500 dark:text-slate-400 select-none ${className}`}
    >
      {/* Page indicator & total items */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span>
          {pageLabel} <strong className="text-slate-800 dark:text-slate-200">{currentPage}</strong> de{' '}
          <strong className="text-slate-800 dark:text-slate-200">{safeTotalPages}</strong>
        </span>
        <span>·</span>
        <span>
          <strong className="text-slate-800 dark:text-slate-200">{totalItems}</strong> {itemsLabel}
        </span>
      </div>

      {/* Per page selector + Navigation buttons */}
      <div className="flex min-w-0 max-w-full flex-wrap items-center justify-center gap-2 sm:gap-4">
        {onItemsPerPageChange && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500">{perPageLabel}</span>
            <div className="w-20 shrink-0">
              <Select
                sizeVariant="sm"
                value={String(itemsPerPage)}
                onChange={(event) =>
                  onItemsPerPageChange(Number(event.target.value))
                }
                aria-label={perPageLabel}
                options={[10, 20, 50, 100].map((value) => ({
                  value: String(value),
                  label: String(value),
                }))}
              />
            </div>
          </div>
        )}

        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="xs"
            icon={<ChevronLeft className="w-4 h-4" />}
            disabled={!canGoPrev}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Página anterior"
          />
          <Button
            variant="outline"
            size="xs"
            icon={<ChevronRight className="w-4 h-4" />}
            disabled={!canGoNext}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Próxima página"
          />
        </div>
      </div>
    </div>
  );
};
