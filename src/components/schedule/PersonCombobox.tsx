import { Check, Loader2, UserPlus, UserRound } from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useMountEffect } from '../../hooks/use-mount-effect';
import { useTranslation } from '../../i18n/useTranslation';
import { ChurchMember } from '../../services/memberApiService';
import { Button, Input } from '../ui';
import type { SchedulePersonValue } from './scheduleFormTypes';

interface PersonComboboxProps {
  value: SchedulePersonValue;
  onChange: (value: SchedulePersonValue) => void;
  members: ChurchMember[];
  membersLoading?: boolean;
  placeholder?: string;
  disabled?: boolean;
  hasError?: boolean;
  allowGuest?: boolean;
}

const memberSublabel = (member: ChurchMember): string | undefined =>
  member.dni || member.email || member.phone || undefined;

export const PersonCombobox: React.FC<PersonComboboxProps> = ({
  value,
  onChange,
  members,
  membersLoading = false,
  placeholder,
  disabled = false,
  hasError = false,
  allowGuest = true,
}) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState(value.name);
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

  const filteredMembers = useMemo(() => {
    if (!normalizedQuery) return members;

    return members.filter((member) => {
      const haystack = [member.name, member.dni, member.email, member.phone]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [members, normalizedQuery]);

  const exactMember = members.find(
    (member) => member.name.trim().toLowerCase() === normalizedQuery
  );
  const showGuestOption =
    allowGuest && trimmedQuery.length > 0 && !exactMember;

  const options = useMemo(() => {
    const list: Array<
      { type: 'member'; member: ChurchMember } | { type: 'guest' }
    > = filteredMembers.map((member) => ({
      type: 'member' as const,
      member,
    }));

    if (showGuestOption) list.push({ type: 'guest' });
    return list;
  }, [filteredMembers, showGuestOption]);

  const selectMember = (member: ChurchMember) => {
    setQuery(member.name);
    setHighlightedIndex(0);
    setIsOpen(false);
    onChange({ memberId: member.memberId, name: member.name });
  };

  const selectGuest = () => {
    const name = trimmedQuery;
    if (!name) return;
    setQuery(name);
    setIsOpen(false);
    onChange({ memberId: '', name });
  };

  const handleChange = (raw: string) => {
    setQuery(raw);
    setHighlightedIndex(0);
    if (!isOpen) {
      updatePosition();
      setIsOpen(true);
    }
    if (allowGuest) onChange({ memberId: '', name: raw });
  };

  const handleFocus = () => {
    updatePosition();
    setIsOpen(true);
    setHighlightedIndex(0);
  };

  const handleBlur = () => {
    window.setTimeout(() => {
      setIsOpen(false);
      if (!allowGuest) {
        const match = members.find(
          (member) =>
            member.name.trim().toLowerCase() === query.trim().toLowerCase()
        );
        if (!match) setQuery(value.name);
      }
    }, 140);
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
        previous < options.length - 1 ? previous + 1 : previous
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((previous) => (previous > 0 ? previous - 1 : 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const option = options[highlightedIndex];
      if (!option) return;
      if (option.type === 'member') selectMember(option.member);
      else selectGuest();
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
    onChange({ memberId: '', name: '' });
  };

  return (
    <div className="relative w-full min-w-0">
      <Input
        ref={inputRef}
        value={query}
        onChange={(event) => handleChange(event.target.value)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        placeholder={placeholder ?? t.schedule.personPlaceholder}
        hasError={hasError}
        disabled={disabled}
        leftIcon={<UserRound className="w-4 h-4" />}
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
            <div role="listbox" className="overflow-y-auto p-1">
              {membersLoading ? (
                <div className="py-6 px-3 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.schedule.catalogLoading}</span>
                </div>
              ) : options.length === 0 ? (
                <div className="py-6 px-3 text-center text-xs text-slate-400">
                  {t.schedule.memberEmptyText}
                </div>
              ) : (
                options.map((option, index) => {
                  if (option.type === 'guest') {
                    return (
                      <Button
                        key="guest"
                        type="button"
                        variant="ghost"
                        size="sm"
                        fullWidth
                        role="option"
                        aria-selected={false}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        onClick={selectGuest}
                        className={`justify-start py-2 [&>span]:w-full ${
                          index === highlightedIndex
                            ? 'bg-slate-50! text-slate-900! dark:bg-slate-800! dark:text-white!'
                            : ''
                        }`}
                      >
                        <span className="flex w-full items-center gap-2">
                          <UserPlus className="w-4 h-4 text-[#462371] dark:text-purple-300 shrink-0" />
                          <span className="truncate">
                            {t.schedule.useAsGuest}: "{trimmedQuery}"
                          </span>
                        </span>
                      </Button>
                    );
                  }

                  const member = option.member;
                  const isSelected = value.memberId === member.memberId;

                  return (
                    <Button
                      key={member.memberId}
                      type="button"
                      variant="ghost"
                      size="sm"
                      fullWidth
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setHighlightedIndex(index)}
                      onClick={() => selectMember(member)}
                      className={`justify-start py-2 [&>span]:w-full ${
                        isSelected
                          ? 'bg-purple-50! text-[#462371]! font-bold! dark:bg-purple-950/40! dark:text-purple-300!'
                          : index === highlightedIndex
                          ? 'bg-slate-50! text-slate-900! dark:bg-slate-800! dark:text-white!'
                          : ''
                      }`}
                    >
                      <span className="flex w-full items-center justify-between gap-2">
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold">
                            {member.name}
                          </span>
                          {memberSublabel(member) && (
                            <span className="block text-[11px] font-mono text-slate-400 dark:text-slate-500 truncate mt-0.5">
                              {memberSublabel(member)}
                            </span>
                          )}
                        </span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-[#462371] dark:text-purple-300 shrink-0" />
                        )}
                      </span>
                    </Button>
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
