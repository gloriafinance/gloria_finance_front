import React, { useMemo, useState } from 'react';
import { CheckCircle2, Link2, RefreshCw, UserPlus, Users } from 'lucide-react';
import { MembersView } from '../components/MembersView';
import { EditMemberModal } from '../components/members/EditMemberModal';
import { PendingMembersView } from '../components/members/PendingMembersView';
import { RegistrationLinkModal } from '../components/members/RegistrationLinkModal';
import { ViewPendingMemberModal } from '../components/members/ViewPendingMemberModal';
import {
  useAllChurchMembersQuery,
  useAllPendingReviewMembersQuery,
  useApproveChurchMemberMutation,
  useChurchMembersListQuery,
  useChurchMembersPendingReviewQuery,
  useRejectChurchMemberMutation,
} from '../hooks/useMemberApiQueries';
import { useTranslation } from '../i18n/useTranslation';
import { formatDateDDMMYYYY } from '../lib/formatters';
import { ChurchMember } from '../services/memberApiService';
import {
  Button,
  ConfirmDialog,
  PageHeader,
  TabItem,
  UnderlineTabs,
} from '../components/ui';

type MemberTab = 'directory' | 'pending';
type PendingActionType = 'approve' | 'reject';

interface PendingAction {
  type: PendingActionType;
  member: ChurchMember;
}

const matchesSearch = (member: ChurchMember, query: string): boolean => {
  if (!query) return true;
  const haystack = [
    member.name,
    member.email,
    member.phone,
    member.dni,
    member.address,
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query);
};

export const MembersPage: React.FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<MemberTab>('directory');

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const [pendingSearchTerm, setPendingSearchTerm] = useState('');
  const [pendingPage, setPendingPage] = useState(1);
  const [pendingPerPage, setPendingPerPage] = useState(10);

  const [editingMember, setEditingMember] = useState<ChurchMember | null>(null);
  const [viewingPendingMember, setViewingPendingMember] =
    useState<ChurchMember | null>(null);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isRegistrationLinkOpen, setIsRegistrationLinkOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeout = React.useRef<number | null>(null);

  const approveMutation = useApproveChurchMemberMutation();
  const rejectMutation = useRejectChurchMemberMutation();

  const showToast = (message: string) => {
    if (toastTimeout.current) window.clearTimeout(toastTimeout.current);
    setToastMessage(message);
    toastTimeout.current = window.setTimeout(
      () => setToastMessage(null),
      3500
    );
  };

  const isDirectoryActive = activeTab === 'directory';
  const isPendingActive = activeTab === 'pending';

  const isFiltering = searchTerm.trim().length > 0 || statusFilter !== '';
  const pendingIsFiltering = pendingSearchTerm.trim().length > 0;

  const listQuery = useChurchMembersListQuery(
    { page: currentPage, perPage },
    isDirectoryActive && !isFiltering
  );
  const allQuery = useAllChurchMembersQuery(
    isDirectoryActive && isFiltering
  );

  const pendingQuery = useChurchMembersPendingReviewQuery({
    page: pendingPage,
    perPage: pendingPerPage,
  });
  const pendingAllQuery = useAllPendingReviewMembersQuery(
    isPendingActive && pendingIsFiltering
  );

  const filteredMembers = useMemo(() => {
    if (!isFiltering) return listQuery.data?.results ?? [];

    const normalizedQuery = searchTerm.trim().toLowerCase();
    return (allQuery.data?.items ?? []).filter((member) => {
      const statusMatches = !statusFilter || member.status === statusFilter;
      const searchMatches = matchesSearch(member, normalizedQuery);
      return statusMatches && searchMatches;
    });
  }, [
    isFiltering,
    listQuery.data?.results,
    allQuery.data?.items,
    searchTerm,
    statusFilter,
  ]);

  const totalItems = isFiltering
    ? filteredMembers.length
    : listQuery.data?.count ?? 0;

  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const safePage = Math.min(currentPage, totalPages);

  const displayedMembers = isFiltering
    ? filteredMembers.slice((safePage - 1) * perPage, safePage * perPage)
    : filteredMembers;

  const directoryQuery = isFiltering ? allQuery : listQuery;

  const filteredPendingMembers = useMemo(() => {
    if (!pendingIsFiltering) return pendingQuery.data?.results ?? [];

    const normalizedQuery = pendingSearchTerm.trim().toLowerCase();
    return (pendingAllQuery.data?.items ?? []).filter((member) =>
      matchesSearch(member, normalizedQuery)
    );
  }, [
    pendingIsFiltering,
    pendingQuery.data?.results,
    pendingAllQuery.data?.items,
    pendingSearchTerm,
  ]);

  const pendingTotalItems = pendingIsFiltering
    ? filteredPendingMembers.length
    : pendingQuery.data?.count ?? 0;

  const pendingTotalPages = Math.max(
    1,
    Math.ceil(pendingTotalItems / pendingPerPage)
  );
  const pendingSafePage = Math.min(pendingPage, pendingTotalPages);

  const displayedPendingMembers = pendingIsFiltering
    ? filteredPendingMembers.slice(
        (pendingSafePage - 1) * pendingPerPage,
        pendingSafePage * pendingPerPage
      )
    : filteredPendingMembers;

  const pendingTabCount = pendingQuery.data?.count ?? 0;
  const pendingActiveQuery = pendingIsFiltering
    ? pendingAllQuery
    : pendingQuery;

  const activeQuery = isDirectoryActive ? directoryQuery : pendingActiveQuery;
  const isFetching = activeQuery.isFetching;

  const handleTabChange = (tab: MemberTab) => {
    setActiveTab(tab);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleStatusFilterChange = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('');
    setCurrentPage(1);
  };

  const handlePendingSearchChange = (value: string) => {
    setPendingSearchTerm(value);
    setPendingPage(1);
  };

  const handlePendingClearSearch = () => {
    setPendingSearchTerm('');
    setPendingPage(1);
  };

  const handleDirectoryRetry = () => {
    if (isFiltering) {
      void allQuery.refetch();
    } else {
      void listQuery.refetch();
    }
  };

  const handlePendingRetry = () => {
    if (pendingIsFiltering) {
      void pendingAllQuery.refetch();
    } else {
      void pendingQuery.refetch();
    }
  };

  const handleRefresh = () => {
    if (isDirectoryActive) {
      handleDirectoryRetry();
      return;
    }
    handlePendingRetry();
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.min(Math.max(1, page), totalPages));
  };

  const handleItemsPerPageChange = (limit: number) => {
    setPerPage(limit);
    setCurrentPage(1);
  };

  const handlePendingPageChange = (page: number) => {
    setPendingPage(Math.min(Math.max(1, page), pendingTotalPages));
  };

  const handlePendingItemsPerPageChange = (limit: number) => {
    setPendingPerPage(limit);
    setPendingPage(1);
  };

  const handleOpenPendingAction = (
    type: PendingActionType,
    member: ChurchMember
  ) => {
    setActionError(null);
    setPendingAction({ type, member });
  };

  const isActionLoading =
    pendingAction?.type === 'approve'
      ? approveMutation.isPending
      : rejectMutation.isPending;

  const handleClosePendingAction = () => {
    if (isActionLoading) return;
    setPendingAction(null);
    setActionError(null);
  };

  const handleConfirmPendingAction = async () => {
    if (!pendingAction || isActionLoading) return;

    setActionError(null);

    try {
      if (pendingAction.type === 'approve') {
        await approveMutation.mutateAsync(pendingAction.member.memberId);
      } else {
        await rejectMutation.mutateAsync(pendingAction.member.memberId);
      }

      setPendingAction(null);
      setPendingPage(1);
      showToast(
        pendingAction.type === 'approve'
          ? t.members.approveSuccess
          : t.members.rejectSuccess
      );
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : pendingAction.type === 'approve'
          ? t.members.approveError
          : t.members.rejectError
      );
    }
  };

  const tabs: TabItem<MemberTab>[] = [
    {
      id: 'directory',
      label: t.members.directoryTab,
      icon: <Users className="w-3.5 h-3.5" />,
    },
    {
      id: 'pending',
      label: t.members.pendingTab,
      icon: <UserPlus className="w-3.5 h-3.5" />,
      count: pendingQuery.data ? pendingTabCount : undefined,
    },
  ];

  const headerCount = isDirectoryActive
    ? totalItems
    : pendingQuery.data
    ? pendingTabCount
    : undefined;
  const headerSubtitle = isDirectoryActive
    ? t.members.subtitle
    : t.members.pendingSubtitle;

  return (
    <>
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs animate-fade-in border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="space-y-6 font-sans">
        <PageHeader
          eyebrow={t.members.eyebrow}
          title={t.members.title}
          subtitle={headerSubtitle}
          count={headerCount}
          icon={<Users className="w-5 h-5" />}
          actions={
            <>
              <Button
                variant="primary"
                size="md"
                icon={<Link2 className="w-4 h-4" />}
                onClick={() => setIsRegistrationLinkOpen(true)}
              >
                {t.members.registrationLink}
              </Button>
              <Button
                variant="outline"
                size="md"
                icon={
                  <RefreshCw
                    className={`w-4 h-4 ${isFetching ? 'animate-spin' : ''}`}
                  />
                }
                onClick={handleRefresh}
                disabled={isFetching}
              >
                {t.members.refresh}
              </Button>
            </>
          }
        />

        <UnderlineTabs<MemberTab>
          tabs={tabs}
          activeTab={activeTab}
          onChange={handleTabChange}
        />

        {isDirectoryActive ? (
          <MembersView
            members={displayedMembers}
            totalItems={totalItems}
            currentPage={safePage}
            totalPages={totalPages}
            perPage={perPage}
            isLoading={directoryQuery.isLoading}
            isError={directoryQuery.isError}
            errorMessage={
              directoryQuery.error instanceof Error
                ? directoryQuery.error.message
                : undefined
            }
            isFiltering={isFiltering}
            isComplete={isFiltering ? allQuery.data?.isComplete : true}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            onSearchChange={handleSearchChange}
            onStatusFilterChange={handleStatusFilterChange}
            onClearFilters={handleClearFilters}
            onRetry={handleDirectoryRetry}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
            onEditMember={setEditingMember}
          />
        ) : (
          <PendingMembersView
            members={displayedPendingMembers}
            totalItems={pendingTotalItems}
            currentPage={pendingSafePage}
            totalPages={pendingTotalPages}
            perPage={pendingPerPage}
            isLoading={pendingActiveQuery.isLoading}
            isError={pendingActiveQuery.isError}
            errorMessage={
              pendingActiveQuery.error instanceof Error
                ? pendingActiveQuery.error.message
                : undefined
            }
            isFiltering={pendingIsFiltering}
            isComplete={
              pendingIsFiltering ? pendingAllQuery.data?.isComplete : true
            }
            searchTerm={pendingSearchTerm}
            onSearchChange={handlePendingSearchChange}
            onClearSearch={handlePendingClearSearch}
            onRetry={handlePendingRetry}
            onPageChange={handlePendingPageChange}
            onItemsPerPageChange={handlePendingItemsPerPageChange}
            onViewMember={setViewingPendingMember}
            onApproveMember={(member) =>
              handleOpenPendingAction('approve', member)
            }
            onRejectMember={(member) =>
              handleOpenPendingAction('reject', member)
            }
          />
        )}
      </div>

      {viewingPendingMember && (
        <ViewPendingMemberModal
          member={viewingPendingMember}
          isOpen
          onClose={() => setViewingPendingMember(null)}
          onApprove={(member) => {
            setViewingPendingMember(null);
            handleOpenPendingAction('approve', member);
          }}
          onReject={(member) => {
            setViewingPendingMember(null);
            handleOpenPendingAction('reject', member);
          }}
        />
      )}

      {pendingAction && (
        <ConfirmDialog
          isOpen
          onClose={handleClosePendingAction}
          onConfirm={handleConfirmPendingAction}
          title={
            pendingAction.type === 'approve'
              ? t.members.approveTitle
              : t.members.rejectTitle
          }
          description={
            pendingAction.type === 'approve'
              ? t.members.approveDescription
              : t.members.rejectDescription
          }
          confirmText={
            pendingAction.type === 'approve'
              ? t.members.approveConfirm
              : t.members.rejectConfirm
          }
          cancelText={t.common.cancel}
          variant={pendingAction.type === 'approve' ? 'success' : 'danger'}
          isLoading={isActionLoading}
          closeOnEsc={!isActionLoading}
        >
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs space-y-1">
            <p className="font-bold text-slate-900 dark:text-white truncate">
              {pendingAction.member.name}
            </p>
            <p className="text-slate-500 dark:text-slate-400 truncate">
              {pendingAction.member.email || t.members.noEmail}
            </p>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
              {t.members.pendingRegisteredAt}{' '}
              {formatDateDDMMYYYY(pendingAction.member.createdAt)}
            </p>
          </div>

          {actionError && (
            <p
              role="alert"
              className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-400"
            >
              {actionError}
            </p>
          )}
        </ConfirmDialog>
      )}

      {editingMember && (
        <EditMemberModal
          key={editingMember.memberId}
          member={editingMember}
          isOpen
          onClose={() => setEditingMember(null)}
          onUpdated={() => {
            setEditingMember(null);
            showToast(t.members.updateSuccess);
          }}
        />
      )}

      {isRegistrationLinkOpen && (
        <RegistrationLinkModal
          isOpen
          onClose={() => setIsRegistrationLinkOpen(false)}
        />
      )}
    </>
  );
};
