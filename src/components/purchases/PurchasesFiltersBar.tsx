import React from 'react';
import { Calendar, Building2, X } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { CostCenter } from '../../types/gloria';
import { FilterCard, SearchInput, Button, Select, Input } from '../ui';

export interface PurchasesFilterState {
  search: string;
  costCenter: string;
  startDate: string;
  endDate: string;
}

interface PurchasesFiltersBarProps {
  filters: PurchasesFilterState;
  costCenters: CostCenter[];
  onFilterChange: (filters: Partial<PurchasesFilterState>) => void;
  onClearFilters: () => void;
}

export const PurchasesFiltersBar: React.FC<PurchasesFiltersBarProps> = ({
  filters,
  costCenters,
  onFilterChange,
  onClearFilters,
}) => {
  const { t } = useTranslation();

  const hasActiveFilters = Boolean(
    filters.search ||
      (filters.costCenter && filters.costCenter !== 'ALL') ||
      filters.startDate ||
      filters.endDate
  );

  return (
    <FilterCard className="space-y-3">
      {/* Top Search & Clear Filters Summary */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex-1">
          <SearchInput
            value={filters.search}
            onChange={(val) => onFilterChange({ search: val })}
            onClear={() => onFilterChange({ search: '' })}
            placeholder={t.purchases.searchPlaceholder}
          />
        </div>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            icon={<X className="w-3.5 h-3.5 text-rose-500" />}
            className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 shrink-0"
          >
            {t.purchases.clearFilters || t.records.filters.clearFilters}
          </Button>
        )}
      </div>

      {/* Dropdown Filters Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 pt-1">
        {/* Cost Center Filter */}
        <Select
          leftIcon={<Building2 className="w-3.5 h-3.5" />}
          value={filters.costCenter}
          onChange={(e) => onFilterChange({ costCenter: e.target.value })}
        >
          <option value="ALL">{t.purchases.allCostCenters}</option>
          {costCenters.map((cc) => (
            <option key={cc.id} value={cc.id}>
              {cc.name} {cc.code ? `(${cc.code})` : ''}
            </option>
          ))}
        </Select>

        {/* Start Date */}
        <Input
          type="date"
          leftIcon={<Calendar className="w-3.5 h-3.5" />}
          value={filters.startDate}
          onChange={(e) => onFilterChange({ startDate: e.target.value })}
          title={t.purchases.startDate}
        />

        {/* End Date */}
        <Input
          type="date"
          leftIcon={<Calendar className="w-3.5 h-3.5" />}
          value={filters.endDate}
          onChange={(e) => onFilterChange({ endDate: e.target.value })}
          title={t.purchases.endDate}
        />
      </div>
    </FilterCard>
  );
};
