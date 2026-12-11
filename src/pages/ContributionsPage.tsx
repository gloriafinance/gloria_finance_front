import { HandCoins, RefreshCw } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { ApproveContributionModal } from '../components/contributions/ApproveContributionModal';
import { ContributionsView } from '../components/contributions/ContributionsView';
import { ContributionDetailModal } from '../components/contributions/ContributionDetailModal';
import { Button, ConfirmDialog, PageHeader } from '../components/ui';
import { useAllChurchMembersQuery } from '../hooks/useMemberApiQueries';
import {
  useContributionsQuery,
  useUpdateContributionStatusMutation,
} from '../hooks/useContributionsQueries';
import { useDashboardAvailabilityAccountsQuery } from '../hooks/useDashboardApiQueries';
import { useMountEffect } from '../hooks/use-mount-effect';
import { contributionCopy } from '../i18n/contributions';
import { useTranslation } from '../i18n/useTranslation';
import { formatCurrency, isSameCurrency, resolveCurrencySymbol } from '../lib/formatters';
import type {
  Contribution,
  ContributionStatus,
} from '../services/contributionsApiService';
import { useAuthStore } from '../store/useAuthStore';
import { useGloriaStore } from '../store/useGloriaStore';

/**
 * Member contributions: remote list, member/status/date filters, pagination and
 * detail with receipt.
 */
export const ContributionsPage: React.FC = () => {
  const { currentLang } = useTranslation();
  const copy = contributionCopy[currentLang];

  const authCurrencySymbol = useAuthStore((state) => state.currencySymbol);
  const church = useGloriaStore((state) => state.church);
  const defaultSymbol = resolveCurrencySymbol(
    authCurrencySymbol || church.symbolFormatMoney || church.currency || 'R$'
  );

  const [memberId, setMemberId] = useState('');
  const [status, setStatus] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [selectedContributionId, setSelectedContributionId] = useState<
    string | null
  >(null);
  const [approvingContribution, setApprovingContribution] =
    useState<Contribution | null>(null);
  const [rejectingContribution, setRejectingContribution] =
    useState<Contribution | null>(null);
  const [actionError, setActionError] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeout = useRef<number | null>(null);

  const invalidRange = Boolean(
    startDate && endDate && startDate > endDate
  );

  const membersQuery = useAllChurchMembersQuery();
  const members = membersQuery.data?.items ?? [];
  const accountsQuery = useDashboardAvailabilityAccountsQuery();
  const updateStatusMutation = useUpdateContributionStatusMutation();

  const showToast = (message: string) => {
    if (toastTimeout.current) window.clearTimeout(toastTimeout.current);
    setToastMessage(message);
    toastTimeout.current = window.setTimeout(() => setToastMessage(null), 3500);
  };

  useMountEffect(() => () => {
    if (toastTimeout.current) window.clearTimeout(toastTimeout.current);
  });

  const contributionsQuery = useContributionsQuery(
    {
      memberId: memberId || undefined,
      status: (status as ContributionStatus) || undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      page: currentPage,
      perPage,
    },
    !invalidRange
  );

  const contributions = contributionsQuery.data?.results ?? [];
  const totalItems = contributionsQuery.data?.count ?? 0;
  const approvalSymbol =
    approvingContribution?.availabilityAccount?.symbol || defaultSymbol;
  const eligibleAccounts = (accountsQuery.data ?? []).filter(
    (account) =>
      account.active && isSameCurrency(account.symbol, approvalSymbol)
  );
  const errorMessage =
    contributionsQuery.error instanceof Error
      ? contributionsQuery.error.message
      : undefined;

  const applyMember = (value: string) => {
    setMemberId(value);
    setCurrentPage(1);
  };

  const applyStatus = (value: string) => {
    setStatus(value);
    setCurrentPage(1);
  };

  const applyStartDate = (value: string) => {
    setStartDate(value);
    setCurrentPage(1);
  };

  const applyEndDate = (value: string) => {
    setEndDate(value);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setMemberId('');
    setStatus('');
    setStartDate('');
    setEndDate('');
    setCurrentPage(1);
  };

  const openApprove = (contribution: Contribution) => {
    setActionError('');
    setRejectingContribution(null);
    setApprovingContribution(contribution);
  };

  const openReject = (contribution: Contribution) => {
    setActionError('');
    setApprovingContribution(null);
    setRejectingContribution(contribution);
  };

  const handleApprove = async (availabilityAccountId: string) => {
    if (!approvingContribution) return;
    setActionError('');
    try {
      await updateStatusMutation.mutateAsync({
        contributionId: approvingContribution.contributionId,
        status: 'PROCESSED',
        availabilityAccountId,
      });
      setApprovingContribution(null);
      showToast(copy.actions.approveSuccess);
    } catch (error) {
      setActionError(
        error instanceof Error && error.message
          ? error.message
          : copy.actions.approveError
      );
    }
  };

  const handleReject = async () => {
    if (!rejectingContribution) return;
    setActionError('');
    try {
      await updateStatusMutation.mutateAsync({
        contributionId: rejectingContribution.contributionId,
        status: 'REJECTED',
      });
      setRejectingContribution(null);
      showToast(copy.actions.rejectSuccess);
    } catch (error) {
      setActionError(
        error instanceof Error && error.message
          ? error.message
          : copy.actions.rejectError
      );
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        count={totalItems}
        icon={<HandCoins className="h-5 w-5" />}
        actions={
          <Button
            variant="outline"
            size="md"
            icon={
              <RefreshCw
                className={`h-4 w-4 ${
                  contributionsQuery.isFetching ? 'animate-spin' : ''
                }`}
              />
            }
            onClick={() => void contributionsQuery.refetch()}
            disabled={contributionsQuery.isFetching}
          >
            {copy.table.refresh}
          </Button>
        }
      />

      <ContributionsView
        contributions={contributions}
        totalItems={totalItems}
        currentPage={currentPage}
        perPage={perPage}
        isLoading={contributionsQuery.isLoading}
        isError={contributionsQuery.isError}
        errorMessage={errorMessage}
        copy={copy}
        members={members}
        membersLoading={membersQuery.isLoading}
        memberId={memberId}
        status={status}
        startDate={startDate}
        endDate={endDate}
        invalidRange={invalidRange}
        defaultSymbol={defaultSymbol}
        onMemberChange={applyMember}
        onStatusChange={applyStatus}
        onStartDateChange={applyStartDate}
        onEndDateChange={applyEndDate}
        onClearFilters={clearFilters}
        onRetry={() => void contributionsQuery.refetch()}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(value) => {
          setPerPage(value);
          setCurrentPage(1);
        }}
        onView={(contribution) =>
          setSelectedContributionId(contribution.contributionId)
        }
        onApprove={openApprove}
        onReject={openReject}
      />

      <ContributionDetailModal
        contributionId={selectedContributionId}
        copy={copy}
        defaultSymbol={defaultSymbol}
        onClose={() => setSelectedContributionId(null)}
      />

      {approvingContribution && (
        <ApproveContributionModal
          key={approvingContribution.contributionId}
          contribution={approvingContribution}
          accounts={eligibleAccounts}
          accountsLoading={accountsQuery.isLoading}
          isLoading={updateStatusMutation.isPending}
          error={actionError}
          copy={copy}
          defaultSymbol={defaultSymbol}
          onClose={() => {
            if (!updateStatusMutation.isPending) {
              setApprovingContribution(null);
              setActionError('');
            }
          }}
          onConfirm={handleApprove}
        />
      )}

      {rejectingContribution && (
        <ConfirmDialog
          isOpen
          onClose={() => {
            if (!updateStatusMutation.isPending) {
              setRejectingContribution(null);
              setActionError('');
            }
          }}
          onConfirm={handleReject}
          title={copy.actions.rejectTitle}
          description={
            <div className="space-y-2">
              <p>{copy.actions.rejectDescription}</p>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-800/30">
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {rejectingContribution.member?.name || '—'}
                </p>
                <p className="mt-0.5 font-mono text-sm font-black tabular-nums text-slate-800 dark:text-slate-100">
                  {formatCurrency(
                    rejectingContribution.amount,
                    rejectingContribution.availabilityAccount?.symbol ||
                      defaultSymbol
                  )}
                </p>
              </div>
              {actionError && (
                <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {actionError}
                </p>
              )}
            </div>
          }
          confirmText={copy.actions.rejectConfirm}
          cancelText={copy.actions.cancel}
          variant="danger"
          isLoading={updateStatusMutation.isPending}
          closeOnEsc={!updateStatusMutation.isPending}
        />
      )}

      {toastMessage && (
        <div
          role="status"
          className="fixed right-4 top-20 z-[60] rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 shadow-lg dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-200"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};
