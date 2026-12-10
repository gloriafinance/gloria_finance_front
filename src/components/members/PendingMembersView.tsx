import { AlertTriangle, RefreshCw, UserPlus } from 'lucide-react';
import React from 'react';
import { useTranslation } from '../../i18n/useTranslation';
import { ChurchMember } from '../../services/memberApiService';
import {
  Button,
  EmptyState,
  Pagination,
  SearchInput,
} from '../ui';
import { MemberCard } from './MemberCard';
import { MemberGridSkeleton } from './MemberGridSkeleton';

interface PendingMembersViewProps {
  members: ChurchMember[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
  perPage: number;
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  isFiltering: boolean;
  isComplete?: boolean;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  onRetry: () => void;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (limit: number) => void;
  onViewMember: (member: ChurchMember) => void;
  onApproveMember: (member: ChurchMember) => void;
  onRejectMember: (member: ChurchMember) => void;
}

export const PendingMembersView: React.FC<PendingMembersViewProps> = ({
  members,
  totalItems,
  currentPage,
  totalPages,
  perPage,
  isLoading,
  isError,
  errorMessage,
  isFiltering,
  isComplete,
  searchTerm,
  onSearchChange,
  onClearSearch,
  onRetry,
  onPageChange,
  onItemsPerPageChange,
  onViewMember,
  onApproveMember,
  onRejectMember,
}) => {
  const { t } = useTranslation();

  const rangeStart =
    totalItems === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const rangeEnd = Math.min(currentPage * perPage, totalItems);

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <SearchInput
          value={searchTerm}
          onChange={onSearchChange}
          placeholder={t.members.pendingSearchPlaceholder}
          aria-label={t.members.pendingSearchPlaceholder}
        />
      </div>

      {isLoading ? (
        <MemberGridSkeleton label={t.members.pendingLoading} />
      ) : isError ? (
        <div className="bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/60 rounded-2xl p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 mx-auto flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {t.members.pendingErrorTitle}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {errorMessage || t.members.pendingErrorDescription}
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            icon={<RefreshCw className="w-3.5 h-3.5" />}
            onClick={onRetry}
          >
            {t.members.retry}
          </Button>
        </div>
      ) : members.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl">
          <EmptyState
            icon={<UserPlus className="w-6 h-6" />}
            title={
              isFiltering
                ? t.members.emptyFilteredTitle
                : t.members.pendingEmptyTitle
            }
            description={
              isFiltering
                ? t.members.emptyFilteredDescription
                : t.members.pendingEmptyDescription
            }
            action={
              isFiltering ? (
                <Button variant="outline" size="sm" onClick={onClearSearch}>
                  {t.members.clearFilters}
                </Button>
              ) : undefined
            }
          />
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.members.showing}{' '}
            <strong className="font-mono font-bold text-slate-700 dark:text-slate-200">
              {rangeStart}
            </strong>
            {' – '}
            <strong className="font-mono font-bold text-slate-700 dark:text-slate-200">
              {rangeEnd}
            </strong>{' '}
            {t.members.of}{' '}
            <strong className="font-mono font-bold text-slate-700 dark:text-slate-200">
              {totalItems}
            </strong>{' '}
            {t.members.pendingPaginationItems}
          </p>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            aria-label={t.members.pendingTab}
          >
            {members.map((member) => (
              <MemberCard
                key={member.memberId}
                member={member}
                dateLabel={t.members.pendingRegisteredAt}
                dateValue={member.createdAt}
                onView={onViewMember}
                onApprove={onApproveMember}
                onReject={onRejectMember}
              />
            ))}
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={perPage}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
              itemsLabel={t.members.pendingPaginationItems}
              pageLabel={t.members.paginationPage}
              perPageLabel={t.members.pendingPaginationPerPage}
            />
          </div>

          {isFiltering && isComplete === false && (
            <p className="text-[11px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-xl px-3 py-2">
              {t.members.pendingPartialResults}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
