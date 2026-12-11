import { HandCoins, RefreshCw } from 'lucide-react';
import React, { useState } from 'react';
import { ContributionsView } from '../components/contributions/ContributionsView';
import { ContributionDetailModal } from '../components/contributions/ContributionDetailModal';
import { Button, PageHeader } from '../components/ui';
import { useAllChurchMembersQuery } from '../hooks/useMemberApiQueries';
import { useContributionsQuery } from '../hooks/useContributionsQueries';
import { contributionCopy } from '../i18n/contributions';
import { useTranslation } from '../i18n/useTranslation';
import { resolveCurrencySymbol } from '../lib/formatters';
import type { ContributionStatus } from '../services/contributionsApiService';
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

  const invalidRange = Boolean(
    startDate && endDate && startDate > endDate
  );

  const membersQuery = useAllChurchMembersQuery();
  const members = membersQuery.data?.items ?? [];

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
      />

      <ContributionDetailModal
        contributionId={selectedContributionId}
        copy={copy}
        defaultSymbol={defaultSymbol}
        onClose={() => setSelectedContributionId(null)}
      />
    </div>
  );
};
