import { Check, Plus } from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useMountEffect } from '../../hooks/use-mount-effect';
import { Input } from './Input';

export interface CreatableComboboxProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  customLabel: string;
  emptyText?: string;
  disabled?: boolean;
  hasError?: boolean;
  leftIcon?: React.ReactNode;
}

export const CreatableCombobox: React.FC<CreatableComboboxProps> = ({
  id,
  value,
  onChange,
  options,
  placeholder,
  customLabel,
  emptyText,
  disabled = false,
  hasError = false,
  leftIcon,
}) => {
  const [query, setQuery] = useState(value);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [dropdownPosition, setDropdownPosition] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    width: number;
    maxHeight: number;
  } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  const updatePosition = () => {
    const rect = inputRef.current?.getBoundingClientRect();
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
        ? { bottom: viewportHeight - rect.top + gap, left, width, maxHeight }
        : { top: rect.bottom + gap, left, width, maxHeight }
    );
  };

  useMountEffect(() => {
    const handleReposition = () => {
      if (isOpenRef.current) updatePosition();
    };

    window.addEventListener('scroll', handleReposition, true);
    window.addEventListener('resize', handleReposition);

    return () => {
      window.removeEventListener('scroll', handleReposition, true);
      window.removeEventListener('resize', handleReposition);
    };
  });

  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const filteredOptions = useMemo(() => {
    if (!normalizedQuery) return options;
    return options.filter((option) =>
      option.toLowerCase().includes(normalizedQuery)
    );
  }, [options, normalizedQuery]);

  const exactMatch = options.some(
    (option) => option.toLowerCase() === normalizedQuery
  );
  const showCustom = trimmedQuery.length > 0 && !exactMatch;
  const optionCount = filteredOptions.length + (showCustom ? 1 : 0);

  const selectValue = (next: string) => {
    setQuery(next);
    onChange(next);
    setIsOpen(false);
  };

  const handleChange = (raw: string) => {
    setQuery(raw);
    onChange(raw);
    setHighlightedIndex(0);
    if (!isOpen) {
      updatePosition();
      setIsOpen(true);
    }
  };

  const handleFocus = () => {
    updatePosition();
    setIsOpen(true);
    setHighlightedIndex(0);
  };

  const handleBlur = () => {
    window.setTimeout(() => setIsOpen(false), 140);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) {
      if (event.key === 'ArrowDown' || event.key === 'Enter') {
        event.preventDefault();
        handleFocus();
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((previous) =>
        previous < optionCount - 1 ? previous + 1 : previous
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((previous) => (previous > 0 ? previous - 1 : 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const option = filteredOptions[highlightedIndex];
      if (option) {
        selectValue(option);
      } else if (showCustom) {
        selectValue(trimmedQuery);
      }
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
    onChange('');
  };

  return (
    <div className="relative w-full min-w-0">
      <Input
        id={id}
        ref={inputRef}
        value={query}
        onChange={(event) => handleChange(event.target.value)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        hasError={hasError}
        disabled={disabled}
        leftIcon={leftIcon}
        clearable
        onClear={handleClear}
        autoComplete="off"
        role="combobox"
        aria-expanded={isOpen}
        aria-autocomplete="list"
      />

      {isOpen &&
        dropdownPosition &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed z-[100] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden animate-fade-in flex flex-col"
            style={{
              left: `${dropdownPosition.left}px`,
              width: `${dropdownPosition.width}px`,
              maxHeight: `${dropdownPosition.maxHeight}px`,
              ...(dropdownPosition.top !== undefined
                ? { top: `${dropdownPosition.top}px` }
                : { bottom: `${dropdownPosition.bottom}px` }),
            }}
            onMouseDown={(event) => event.preventDefault()}
          >
            <div className="overflow-y-auto p-1">
              {optionCount === 0 ? (
                <div className="py-6 px-3 text-center text-xs text-slate-400">
                  {emptyText}
                </div>
              ) : (
                <>
                  {filteredOptions.map((option, index) => {
                    const isSelected = value === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onMouseEnter={() => setHighlightedIndex(index)}
                        onClick={() => selectValue(option)}
                        className={`w-full px-3 py-2 text-left rounded-xl text-xs flex items-center justify-between gap-2 transition-colors ${
                          isSelected
                            ? 'bg-purple-50 dark:bg-purple-950/40 text-[#462371] dark:text-purple-300 font-bold'
                            : index === highlightedIndex
                            ? 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate">{option}</span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-[#462371] dark:text-purple-300 shrink-0" />
                        )}
                      </button>
                    );
                  })}

                  {showCustom && (
                    <button
                      type="button"
                      onMouseEnter={() =>
                        setHighlightedIndex(filteredOptions.length)
                      }
                      onClick={() => selectValue(trimmedQuery)}
                      className={`w-full px-3 py-2 text-left rounded-xl text-xs flex items-center gap-2 transition-colors ${
                        highlightedIndex === filteredOptions.length
                          ? 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Plus className="w-4 h-4 text-[#462371] dark:text-purple-300 shrink-0" />
                      <span className="truncate">
                        {customLabel}: "{trimmedQuery}"
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
