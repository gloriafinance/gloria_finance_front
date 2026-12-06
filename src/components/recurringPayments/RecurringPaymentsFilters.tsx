import React from 'react';
import { Filter, RefreshCw, RotateCcw, Tag } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { Button, FilterCard, SearchInput, Select } from '../ui';
import {
  RecurringPaymentStatusFilter,
  RecurringPaymentTypeFilter,
  RecurringPaymentsFiltersState,
} from './recurringPaymentUtils';

interface RecurringPaymentsFiltersProps {
  filters: RecurringPaymentsFiltersState;
  onFiltersChange: (partial: Partial<RecurringPaymentsFiltersState>) => void;
  onClearFilters: () => void;
  onRefresh: () => void;
  isFetching: boolean;
}

export const RecurringPaymentsFilters: React.FC<RecurringPaymentsFiltersProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
  onRefresh,
  isFetching,
}) => {
  const { t } = useTranslation();
  const tr = t.recurringPayments;

  const hasActiveFilters =
    Boolean(filters.search.trim()) ||
    filters.status !== 'ALL' ||
    filters.type !== 'ALL';

  return (
    <FilterCard className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 text-xs">
      <div className="flex-1">
        <SearchInput
          value={filters.search}
          onChange={(value) => onFiltersChange({ search: value })}
          placeholder={tr.searchPlaceholder}
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <Select
          leftIcon={<Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
          value={filters.status}
          onChange={(e) =>
            onFiltersChange({
              status: e.target.value as RecurringPaymentStatusFilter,
            })
          }
          fullWidth={false}
          className="min-w-[180px]"
        >
          <option value="ALL">{tr.allStatuses}</option>
          <option value="ACTIVE">{tr.statusActive}</option>
          <option value="INACTIVE">{tr.statusInactive}</option>
        </Select>

        <Select
          leftIcon={<Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
          value={filters.type}
          onChange={(e) =>
            onFiltersChange({
              type: e.target.value as RecurringPaymentTypeFilter,
            })
          }
          fullWidth={false}
          className="min-w-[180px]"
        >
          <option value="ALL">{tr.allTypes}</option>
          <option value="FIXED">{tr.typeFixed}</option>
          <option value="VARIABLE">{tr.typeVariable}</option>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            icon={<RotateCcw className="w-3.5 h-3.5" />}
            onClick={onClearFilters}
          >
            {tr.clearFilters}
          </Button>
        )}

        <Button
          variant="outline"
          size="sm"
          icon={<RefreshCw className="w-3.5 h-3.5" />}
          isLoading={isFetching}
          onClick={onRefresh}
        >
          {t.common.refresh}
        </Button>
      </div>
    </FilterCard>
  );
};
