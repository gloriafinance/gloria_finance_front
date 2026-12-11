import React, { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Loader2, Search, X } from 'lucide-react';
import { useMountEffect } from '../../hooks/use-mount-effect';

export interface SearchableSelectOption {
  value: string;
  label: string;
  sublabel?: string;
  keywords?: string;
  disabled?: boolean;
  /** Optional leading visual, e.g. a bank logo. */
  icon?: React.ReactNode;
}

export interface SearchableSelectProps {
  options: SearchableSelectOption[];
  value: string;
  onChange: (value: string, option?: SearchableSelectOption | null) => void;
  id?: string;
  ariaLabel?: string;
  sizeVariant?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  /** Hide the integrated search box for short option lists. */
  searchable?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  loadingText?: string;
  isLoading?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  clearable?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
}

export const SearchableSelect: React.FC<SearchableSelectProps> = ({
  options,
  value,
  onChange,
  id,
  ariaLabel,
  sizeVariant = 'md',
  fullWidth = true,
  searchable = true,
  placeholder = 'Selecione...',
  searchPlaceholder = 'Buscar...',
  emptyText = 'Nenhum resultado encontrado.',
  loadingText = 'Carregando...',
  isLoading = false,
  disabled = false,
  hasError = false,
  clearable = true,
  leftIcon,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [dropdownPosition, setDropdownPosition] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    width: number;
    maxHeight: number;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  const updateDropdownPosition = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect || typeof window === 'undefined') return;

    const margin = 8;
    const gap = 6;
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const spaceBelow = viewportHeight - rect.bottom - gap - margin;
    const spaceAbove = rect.top - gap - margin;
    const openAbove = spaceBelow < 220 && spaceAbove > spaceBelow;
    const availableSpace = openAbove ? spaceAbove : spaceBelow;
    const maxHeight = Math.max(160, Math.min(288, availableSpace));
    const width = Math.min(rect.width, viewportWidth - margin * 2);
    const left = Math.max(
      margin,
      Math.min(rect.left, viewportWidth - width - margin)
    );

    setDropdownPosition(
      openAbove
        ? {
            bottom: viewportHeight - rect.top + gap,
            left,
            width,
            maxHeight,
          }
        : {
            top: rect.bottom + gap,
            left,
            width,
            maxHeight,
          }
    );
  };

  useMountEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const isInsideTrigger = containerRef.current?.contains(target);
      const isInsideDropdown = dropdownRef.current?.contains(target);

      if (!isInsideTrigger && !isInsideDropdown) {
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
    const handleReposition = () => {
      if (isOpenRef.current) updateDropdownPosition();
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleReposition, true);
    window.addEventListener('resize', handleReposition);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleReposition, true);
      window.removeEventListener('resize', handleReposition);
    };
  });

  const filteredOptions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => {
      const matchLabel = opt.label.toLowerCase().includes(q);
      const matchSub = opt.sublabel?.toLowerCase().includes(q) ?? false;
      const matchKeywords = opt.keywords?.toLowerCase().includes(q) ?? false;
      return matchLabel || matchSub || matchKeywords;
    });
  }, [options, searchQuery]);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) || null,
    [options, value]
  );

  const handleSelect = (option: SearchableSelectOption) => {
    if (option.disabled) return;
    onChange(option.value, option);
    setIsOpen(false);
    setSearchQuery('');
    buttonRef.current?.focus();
  };

  const handleToggle = () => {
    if (disabled) return;
    const nextOpen = !isOpen;
    if (nextOpen) updateDropdownPosition();
    setIsOpen(nextOpen);
    setHighlightedIndex(0);
    if (nextOpen && searchable) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 40);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleToggle();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev < filteredOptions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredOptions[highlightedIndex];
      if (target && !target.disabled) {
        handleSelect(target);
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative min-w-0 font-sans ${
        fullWidth ? 'w-full' : 'inline-block w-auto'
      } ${className}`}
    >
      <button
        ref={buttonRef}
        id={id}
        type="button"
        disabled={disabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        className={`${
          fullWidth ? 'w-full' : 'w-auto'
        } min-w-0 bg-slate-50/80 dark:bg-slate-800/80 border rounded-xl text-left flex items-center justify-between gap-2 transition-all outline-hidden ${
          sizeVariant === 'lg'
            ? 'h-12 px-3.5 text-sm'
            : sizeVariant === 'sm'
              ? 'h-8 px-2.5 text-xs'
              : 'px-3 py-2 text-xs'
        } ${
          hasError
            ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-700 text-rose-950 dark:text-rose-100'
            : isOpen
            ? 'bg-white dark:bg-slate-900 border-[#462371] dark:border-purple-400 ring-2 ring-[#462371]/20 dark:ring-purple-400/25'
            : 'border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {leftIcon && (
            <span className="text-slate-400 dark:text-slate-500 shrink-0">
              {leftIcon}
            </span>
          )}
          {isLoading ? (
            <span className="text-slate-400 dark:text-slate-500 truncate flex items-center gap-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              <span>{loadingText}</span>
            </span>
          ) : selectedOption ? (
            <>
              {selectedOption.icon && (
                <span className="shrink-0">{selectedOption.icon}</span>
              )}
              <span className="text-slate-900 dark:text-slate-100 font-medium truncate">
                {selectedOption.label}
                {selectedOption.sublabel ? ` (${selectedOption.sublabel})` : ''}
              </span>
            </>
          ) : (
            <span className="text-slate-400 dark:text-slate-500 truncate">
              {placeholder}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0 text-slate-400">
          {clearable && value && !disabled && (
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                onChange('', null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  onChange('', null);
                }
              }}
              className="p-0.5 hover:text-slate-600 dark:hover:text-slate-200 rounded-md transition-colors"
            >
              <X className="w-3 h-3" />
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 stroke-[2.5] transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[#462371] dark:text-purple-400' : ''
            }`}
          />
        </div>
      </button>

      {isOpen &&
        dropdownPosition &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={dropdownRef}
            role="listbox"
            className="fixed z-[100] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden animate-fade-in flex flex-col"
            style={{
              left: `${dropdownPosition.left}px`,
              width: `${dropdownPosition.width}px`,
              maxHeight: `${dropdownPosition.maxHeight}px`,
              ...(dropdownPosition.top !== undefined
                ? { top: `${dropdownPosition.top}px` }
                : { bottom: `${dropdownPosition.bottom}px` }),
            }}
          >
          {/* Integrated Search Input */}
          {searchable && (
            <div className="p-2.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder={searchPlaceholder}
                className="w-full bg-transparent text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-md"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          )}

          {/* Options List */}
          <div className="overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60 p-1 flex-1">
            {isLoading ? (
              <div className="py-6 px-3 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{loadingText}</span>
              </div>
            ) : filteredOptions.length === 0 ? (
              <div className="py-6 px-3 text-center text-xs text-slate-400">
                {emptyText}
              </div>
            ) : (
              filteredOptions.map((option, idx) => {
                const isSelected = option.value === value;
                const isHighlighted = idx === highlightedIndex;
                return (
                  <button
                    key={option.value}
                    type="button"
                    disabled={option.disabled}
                    onClick={() => handleSelect(option)}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    className={`w-full px-3 py-2 text-left rounded-xl text-xs flex items-center justify-between gap-2 transition-colors ${
                      isSelected
                        ? 'bg-purple-50 dark:bg-purple-950/40 text-[#462371] dark:text-purple-300 font-bold'
                        : isHighlighted
                        ? 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    } ${option.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2">
                      {option.icon && (
                        <span className="shrink-0">{option.icon}</span>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold">
                          {option.label}
                        </div>
                        {option.sublabel && (
                          <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500 truncate mt-0.5">
                            {option.sublabel}
                          </div>
                        )}
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-[#462371] dark:text-purple-300 shrink-0" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
