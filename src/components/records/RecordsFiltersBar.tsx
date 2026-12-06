import { Calendar, Filter, Landmark, X } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "../../i18n/useTranslation";
import { FinancialConcept } from "../../types/gloria";
import { FinancialConceptSelect } from "../common/FinancialConceptSelect";
import { Button, FilterCard, Input, SearchInput, Select } from "../ui";

export interface RecordsFilterState {
  search: string;
  conceptType:
    | "ALL"
    | "INCOME"
    | "OUTGO"
    | "PURCHASE"
    | "REVERSAL"
    | "TRANSFER";
  availabilityAccountId: string;
  financialConceptId: string;
  startDate: string;
  endDate: string;
}

interface RecordsFiltersBarProps {
  filters: RecordsFilterState;
  accounts: Array<{ id: string; name: string }>;
  concepts: FinancialConcept[] | Array<{ id: string; name: string }>;
  onFilterChange: (filters: Partial<RecordsFilterState>) => void;
  onClearFilters: () => void;
}

export const RecordsFiltersBar: React.FC<RecordsFiltersBarProps> = ({
  filters,
  accounts,
  concepts,
  onFilterChange,
  onClearFilters,
}) => {
  const { t, currentLang: lang } = useTranslation();
  const [localSearch, setLocalSearch] = useState(filters.search);
  const debounceTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalSearch(val);
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      onFilterChange({ search: val });
    }, 300);
  };

  const hasActiveFilters =
    Boolean(filters.search) ||
    filters.conceptType !== "ALL" ||
    filters.availabilityAccountId !== "ALL" ||
    filters.financialConceptId !== "ALL" ||
    Boolean(filters.startDate) ||
    Boolean(filters.endDate);

  return (
    <FilterCard className="space-y-3">
      {/* Top Search & Filter Summary */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex-1">
          <SearchInput
            value={localSearch}
            onChange={(val) => {
              setLocalSearch(val);
              if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
              }
              debounceTimerRef.current = setTimeout(() => {
                onFilterChange({ search: val });
              }, 300);
            }}
            onClear={() => {
              setLocalSearch("");
              onFilterChange({ search: "" });
            }}
            placeholder={t.records.filters.searchPlaceholder}
          />
        </div>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setLocalSearch("");
              onClearFilters();
            }}
            icon={<X className="w-3.5 h-3.5 text-rose-500" />}
            className="text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 shrink-0"
          >
            {t.records.filters.clearFilters}
          </Button>
        )}
      </div>

      {/* Dropdown Filters Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2.5 pt-1">
        {/* Type Filter */}
        <Select
          leftIcon={<Filter className="w-3.5 h-3.5" />}
          value={filters.conceptType}
          onChange={(e) =>
            onFilterChange({
              conceptType: e.target.value as RecordsFilterState["conceptType"],
            })
          }
        >
          <option value="ALL">{t.records.filters.allTypes}</option>
          <option value="INCOME">{t.records.filters.income}</option>
          <option value="OUTGO">{t.records.filters.outgo}</option>
          <option value="PURCHASE">{t.records.filters.purchase}</option>
          <option value="TRANSFER">{t.records.filters.transfer}</option>
          <option value="REVERSAL">{t.records.filters.reversal}</option>
        </Select>

        {/* Searchable Concept Filter */}
        <div>
          <FinancialConceptSelect
            concepts={concepts as any}
            value={filters.financialConceptId}
            onChange={(id) => onFilterChange({ financialConceptId: id })}
            allOptionLabel={t.records.filters.allConcepts}
            placeholder={t.records.filters.conceptFilterPlaceholder}
            filterType={
              filters.conceptType !== "ALL" ? filters.conceptType : undefined
            }
          />
        </div>

        {/* Availability Account Filter */}
        <Select
          leftIcon={<Landmark className="w-3.5 h-3.5" />}
          value={filters.availabilityAccountId}
          onChange={(e) =>
            onFilterChange({ availabilityAccountId: e.target.value })
          }
        >
          <option value="ALL">{t.records.filters.allAccounts}</option>
          {accounts.map((acc) => (
            <option key={acc.id} value={acc.id}>
              {acc.name}
            </option>
          ))}
        </Select>

        {/* Start Date */}
        <Input
          type="date"
          leftIcon={<Calendar className="w-3.5 h-3.5" />}
          value={filters.startDate}
          onChange={(e) => onFilterChange({ startDate: e.target.value })}
          title={t.records.filters.startDate}
        />

        {/* End Date */}
        <Input
          type="date"
          leftIcon={<Calendar className="w-3.5 h-3.5" />}
          value={filters.endDate}
          onChange={(e) => onFilterChange({ endDate: e.target.value })}
          title={t.records.filters.endDate}
        />
      </div>
    </FilterCard>
  );
};
