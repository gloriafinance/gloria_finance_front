import React, { useState, useRef, useMemo, useId } from 'react';
import {
  Search,
  X,
  Check,
  ChevronDown,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingCart,
  ArrowRightLeft,
} from 'lucide-react';
import { FinancialConcept } from '../../types/gloria';
import { useTranslation } from '../../i18n/useTranslation';
import { useMountEffect } from '../../hooks/use-mount-effect';
import { useFinancialConceptsQuery } from '../../hooks/useFinancialRecordsApiQueries';
import { Button, Input } from '../ui';

export interface FinancialConceptItem {
  id: string;
  name: string;
  type?: 'INCOME' | 'OUTGO' | 'PURCHASE' | 'TRANSFER' | string;
  description?: string;
  code?: string;
  statementCategory?: string;
  costCenterId?: string;
}

export interface FinancialConceptSelectProps {
  /**
   * Optional concept list. If omitted or empty, the component will automatically
   * fetch the church's financial concepts from the backend API.
   */
  concepts?: FinancialConceptItem[];
  value: string;
  onChange: (conceptId: string, selectedConcept?: FinancialConceptItem | null) => void;
  label?: string;
  placeholder?: string;
  allOptionLabel?: string; // If set (e.g. "Todos os conceitos"), enables 'ALL' selection
  excludeTypes?: string[];
  filterType?: string; // e.g. 'INCOME' | 'OUTGO'
  /**
   * When false, the component never falls back to its own concepts query.
   * Callers that already pass an authoritative list (e.g. active OUTGO concepts)
   * use this to avoid showing concepts the backend would reject.
   */
  autoFetch?: boolean;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  error?: string | null;
}

/**
 * Reusable & Searchable Financial Concept Select component.
 * Fully internationalized using translations without any hardcoded labels.
 */
export const FinancialConceptSelect: React.FC<FinancialConceptSelectProps> = ({
  concepts: propConcepts,
  value,
  onChange,
  label,
  placeholder,
  allOptionLabel,
  excludeTypes,
  filterType,
  autoFetch = true,
  disabled = false,
  required = false,
  className = '',
  error,
}) => {
  const { t } = useTranslation();
  const triggerId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Self-fetch concepts if not provided by parent
  const { data: apiConcepts = [] } = useFinancialConceptsQuery();

  const sourceConcepts: FinancialConceptItem[] = useMemo(() => {
    if (!autoFetch) return propConcepts ?? [];
    if (propConcepts && propConcepts.length > 0) {
      return propConcepts;
    }
    return apiConcepts;
  }, [propConcepts, apiConcepts, autoFetch]);

  // Close dropdown on click outside or escape key
  useMountEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setSearchQuery('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  });

  // Filter concepts based on exclusions, type filter, and search query
  const filteredConcepts = useMemo(() => {
    let list = sourceConcepts;
    if (excludeTypes && excludeTypes.length > 0) {
      list = list.filter((c) => !excludeTypes.includes(c.type || ''));
    }
    if (filterType && filterType !== 'ALL') {
      list = list.filter((c) => (c.type || '').toUpperCase() === filterType.toUpperCase());
    }
    if (!searchQuery.trim()) return list;
    const query = searchQuery.toLowerCase().trim();
    return list.filter((c) => {
      const matchName = c.name?.toLowerCase().includes(query) ?? false;
      const matchDesc = c.description ? c.description.toLowerCase().includes(query) : false;
      const matchCode = c.code ? c.code.toLowerCase().includes(query) : false;
      const matchType = c.type ? c.type.toLowerCase().includes(query) : false;
      const matchCat = c.statementCategory ? c.statementCategory.toLowerCase().includes(query) : false;
      return matchName || matchDesc || matchCode || matchType || matchCat;
    });
  }, [sourceConcepts, excludeTypes, filterType, searchQuery]);

  // Find currently selected concept
  const selectedConcept = useMemo(() => {
    if (!value || value === 'ALL') return null;
    return sourceConcepts.find((c) => c.id === value) || null;
  }, [sourceConcepts, value]);

  const defaultPlaceholder =
    placeholder ||
    (allOptionLabel
      ? t.conceptSelect.allConcepts
      : t.conceptSelect.selectPlaceholder);

  const handleSelect = (id: string) => {
    const found = sourceConcepts.find((c) => c.id === id) || null;
    onChange(id, found);
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleToggle = () => {
    if (disabled) return;
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev < filteredConcepts.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredConcepts[highlightedIndex]) {
        handleSelect(filteredConcepts[highlightedIndex].id);
      }
    }
  };

  const getTypeBadge = (type?: string) => {
    const upper = (type || '').toUpperCase();
    if (upper === 'EXPENSE' || upper === 'OUTGO') {
      return (
        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 shrink-0">
          <ArrowDownRight className="w-2.5 h-2.5" />
          <span>{t.conceptSelect.typeExpense}</span>
        </span>
      );
    }
    if (upper === 'PURCHASE') {
      return (
        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#FF9E01]/10 dark:bg-[#FF9E01]/20 text-[#FF9E01] border border-[#FF9E01]/20 shrink-0">
          <ShoppingCart className="w-2.5 h-2.5" />
          <span>{t.conceptSelect.typePurchase}</span>
        </span>
      );
    }
    if (upper === 'TRANSFER') {
      return (
        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-400 shrink-0">
          <ArrowRightLeft className="w-2.5 h-2.5" />
          <span>{t.conceptSelect.typeTransfer}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 shrink-0">
        <ArrowUpRight className="w-2.5 h-2.5" />
        <span>{t.conceptSelect.typeIncome}</span>
      </span>
    );
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {label && (
        <label
          htmlFor={triggerId}
          className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {/* Trigger Button */}
        <Button
          id={triggerId}
          type="button"
          variant="outline"
          size="md"
          fullWidth
          disabled={disabled}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className={`justify-start [&>span]:w-full ${
            error
              ? 'border-rose-400! bg-rose-50/50! dark:bg-rose-950/20!'
              : isOpen
              ? 'border-[#462371]! bg-white! ring-2 ring-[#462371]/20 dark:border-purple-400! dark:bg-slate-900! dark:ring-purple-400/25'
              : 'border-slate-200! bg-slate-50/80! dark:border-slate-700/80! dark:bg-slate-800/80!'
          }`}
        >
          <span
            className={`flex items-center gap-2 min-w-0 flex-1 ${
              value && value !== 'ALL' && allOptionLabel ? 'pr-5' : ''
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400 shrink-0" />
            {selectedConcept ? (
              <span className="flex items-center gap-2 min-w-0">
                {getTypeBadge(selectedConcept.type)}
                <span className="text-slate-900 dark:text-white font-semibold truncate">
                  {selectedConcept.name}
                </span>
              </span>
            ) : value === 'ALL' && allOptionLabel ? (
              <span className="text-slate-700 dark:text-slate-200 font-medium truncate">
                {allOptionLabel}
              </span>
            ) : (
              <span className="text-slate-400 dark:text-slate-500 truncate">
                {defaultPlaceholder}
              </span>
            )}
          </span>

          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 text-slate-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[#462371] dark:text-purple-400' : ''
            }`}
          />
        </Button>

        {value && value !== 'ALL' && allOptionLabel && (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            disabled={disabled}
            aria-label={allOptionLabel}
            title={allOptionLabel}
            icon={<X className="w-3 h-3" />}
            onClick={(e) => {
              e.stopPropagation();
              handleSelect('ALL');
            }}
            className="absolute right-8 top-1/2 -translate-y-1/2 p-1!"
          />
        )}
      </div>

      {/* Hidden input to satisfy native form required validation if present */}
      {required && (
        <div className="sr-only">
          <Input
            type="text"
            tabIndex={-1}
            required
            value={value && value !== 'ALL' ? value : ''}
            onChange={() => {}}
            fullWidth={false}
            className="sr-only"
          />
        </div>
      )}

      {/* Dropdown Menu Popover */}
      {isOpen && (
        <div className="absolute z-60 left-0 right-0 mt-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden animate-fade-in flex flex-col max-h-72">
          {/* Search Box Header */}
          <div className="p-2.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90">
            <Input
              ref={searchInputRef}
              type="text"
              sizeVariant="sm"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setHighlightedIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder={t.conceptSelect.searchPlaceholder}
              aria-label={t.conceptSelect.searchPlaceholder}
              leftIcon={<Search className="w-3.5 h-3.5" />}
              clearable
              onClear={() => {
                setSearchQuery('');
                searchInputRef.current?.focus();
              }}
            />
          </div>

          {/* Concepts List */}
          <div
            ref={listRef}
            role="listbox"
            className="overflow-y-auto p-1 flex-1"
          >
            {/* 'ALL' option when allOptionLabel is provided */}
            {allOptionLabel && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                fullWidth
                role="option"
                aria-selected={value === 'ALL' || !value}
                onClick={() => handleSelect('ALL')}
                className={`justify-start py-2 border-t-slate-100 dark:border-t-slate-800/60 first:border-t-0 [&>span]:w-full ${
                  value === 'ALL' || !value
                    ? 'bg-purple-50! text-[#462371]! font-bold! dark:bg-purple-950/40! dark:text-purple-300!'
                    : ''
                }`}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    <span>{allOptionLabel}</span>
                  </span>
                  {(value === 'ALL' || !value) && (
                    <Check className="w-3.5 h-3.5 text-[#462371] dark:text-purple-400" />
                  )}
                </span>
              </Button>
            )}

            {filteredConcepts.length === 0 ? (
              <div className="py-6 px-3 text-center text-xs text-slate-400 dark:text-slate-500">
                {t.conceptSelect.noResults}
              </div>
            ) : (
              filteredConcepts.map((concept, idx) => {
                const isSelected = value === concept.id;
                const isHighlighted = idx === highlightedIndex;

                return (
                  <Button
                    key={concept.id}
                    type="button"
                    variant="ghost"
                    size="sm"
                    fullWidth
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(concept.id)}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    className={`justify-start py-2.5 border-t-slate-100 dark:border-t-slate-800/60 first:border-t-0 [&>span]:w-full ${
                      isSelected
                        ? 'bg-purple-50! text-[#462371]! dark:bg-purple-950/40! dark:text-purple-300!'
                        : isHighlighted
                        ? 'bg-slate-100! text-slate-900! dark:bg-slate-800/80! dark:text-white!'
                        : ''
                    }`}
                  >
                    <span className="flex w-full items-start justify-between gap-3">
                      <span className="min-w-0 flex-1 space-y-0.5">
                        <span className="flex items-center gap-2 flex-wrap">
                          {getTypeBadge(concept.type)}
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {concept.name}
                          </span>
                          {concept.code && (
                            <span className="text-[10px] font-mono text-slate-400">
                              {concept.code}
                            </span>
                          )}
                        </span>
                        {concept.description && (
                          <span className="block text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                            {concept.description}
                          </span>
                        )}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#462371] dark:text-purple-400 shrink-0 mt-0.5" />
                      )}
                    </span>
                  </Button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
