import { Check, Eye, Users, X } from 'lucide-react';
import React from 'react';
import type { ContributionCopy } from '../../i18n/contributions';
import { formatCurrency, formatDateDDMMYYYY } from '../../lib/formatters';
import type { ChurchMember } from '../../services/memberApiService';
import type { Contribution } from '../../services/contributionsApiService';
import {
  Badge,
  Button,
  DataTable,
  EmptyState,
  FormField,
  Input,
  LoadingState,
  SearchableSelect,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui';
import { ContributionStatusBadge } from './ContributionStatusBadge';

interface ContributionsViewProps {
  contributions: Contribution[];
  totalItems: number;
  currentPage: number;
  perPage: number;
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  copy: ContributionCopy;
  members: ChurchMember[];
  membersLoading: boolean;
  memberId: string;
  status: string;
  startDate: string;
  endDate: string;
  invalidRange: boolean;
  defaultSymbol: string;
  onMemberChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onClearFilters: () => void;
  onRetry: () => void;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (perPage: number) => void;
  onView: (contribution: Contribution) => void;
  onApprove: (contribution: Contribution) => void;
  onReject: (contribution: Contribution) => void;
}

export const ContributionsView: React.FC<ContributionsViewProps> = ({
  contributions,
  totalItems,
  currentPage,
  perPage,
  isLoading,
  isError,
  errorMessage,
  copy,
  members,
  membersLoading,
  memberId,
  status,
  startDate,
  endDate,
  invalidRange,
  defaultSymbol,
  onMemberChange,
  onStatusChange,
  onStartDateChange,
  onEndDateChange,
  onClearFilters,
  onRetry,
  onPageChange,
  onItemsPerPageChange,
  onView,
  onApprove,
  onReject,
}) => {
  const statusOptions = [
    { value: '', label: copy.filters.allStatuses },
    { value: 'PROCESSED', label: copy.statuses.PROCESSED },
    {
      value: 'PENDING_VERIFICATION',
      label: copy.statuses.PENDING_VERIFICATION,
    },
    { value: 'REJECTED', label: copy.statuses.REJECTED },
    { value: 'REFUNDED', label: copy.statuses.REFUNDED },
  ];

  const memberOptions = members.map((member) => ({
    value: member.memberId,
    label: member.name,
    keywords: member.dni || member.email || member.phone || undefined,
  }));

  const hasFilters = Boolean(memberId || status || startDate || endDate);
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <FormField
            label={copy.filters.member}
            htmlFor="contribution-filter-member"
          >
            <SearchableSelect
              id="contribution-filter-member"
              ariaLabel={copy.filters.member}
              value={memberId}
              onChange={onMemberChange}
              options={memberOptions}
              placeholder={copy.filters.memberPlaceholder}
              searchable
              clearable
              isLoading={membersLoading}
              loadingText={copy.table.loading}
            />
          </FormField>

          <FormField
            label={copy.filters.status}
            htmlFor="contribution-filter-status"
          >
            <Select
              id="contribution-filter-status"
              value={status}
              onChange={(event) => onStatusChange(event.target.value)}
              options={statusOptions}
            />
          </FormField>

          <FormField
            label={copy.filters.startDate}
            htmlFor="contribution-filter-start"
          >
            <Input
              id="contribution-filter-start"
              type="date"
              value={startDate}
              onChange={(event) => onStartDateChange(event.target.value)}
            />
          </FormField>

          <FormField
            label={copy.filters.endDate}
            htmlFor="contribution-filter-end"
          >
            <Input
              id="contribution-filter-end"
              type="date"
              value={endDate}
              onChange={(event) => onEndDateChange(event.target.value)}
            />
          </FormField>

          <div className="flex items-end">
            <Button
              variant="outline"
              size="md"
              fullWidth
              onClick={onClearFilters}
              disabled={!hasFilters}
            >
              {copy.filters.clear}
            </Button>
          </div>
        </div>

        {invalidRange && (
          <p role="alert" className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-400">
            {copy.filters.invalidRange}
          </p>
        )}
      </div>

      <DataTable
        toolbar={
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#462371] dark:text-purple-300" />
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {copy.title}
              </h3>
              {!isLoading && !isError && (
                <Badge variant="neutral" size="xs">
                  {totalItems} {copy.table.results}
                </Badge>
              )}
            </div>
          </div>
        }
        pagination={
          !isLoading && !isError && totalItems > 0 ? (
            <DataTable.Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={perPage}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
              itemsLabel={copy.table.results}
              pageLabel={copy.table.page}
              perPageLabel={copy.table.perPage}
            />
          ) : undefined
        }
      >
        {isLoading ? (
          <LoadingState compact title={copy.table.loading} />
        ) : isError ? (
          <EmptyState
            title={copy.table.errorTitle}
            description={errorMessage || copy.table.errorDescription}
            action={
              <Button variant="outline" size="sm" onClick={onRetry}>
                {copy.table.retry}
              </Button>
            }
          />
        ) : contributions.length === 0 ? (
          <EmptyState
            title={copy.table.emptyTitle}
            description={copy.table.emptyDescription}
            action={
              hasFilters ? (
                <Button variant="outline" size="sm" onClick={onClearFilters}>
                  {copy.filters.clear}
                </Button>
              ) : undefined
            }
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{copy.table.date}</TableHead>
                <TableHead>{copy.table.member}</TableHead>
                <TableHead>{copy.table.concept}</TableHead>
                <TableHead>{copy.table.account}</TableHead>
                <TableHead align="right">{copy.table.amount}</TableHead>
                <TableHead>{copy.table.status}</TableHead>
                <TableHead align="right">{copy.table.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contributions.map((contribution) => {
                const symbol =
                  contribution.availabilityAccount?.symbol || defaultSymbol;
                return (
                  <TableRow key={contribution.contributionId}>
                    <TableCell className="whitespace-nowrap">
                      {formatDateDDMMYYYY(
                        contribution.paidAt || contribution.createdAt
                      )}
                    </TableCell>
                    <TableCell>
                      <p className="font-semibold text-slate-800 dark:text-slate-100">
                        {contribution.member?.name || '—'}
                      </p>
                    </TableCell>
                    <TableCell>
                      {contribution.financeConcept?.name || '—'}
                    </TableCell>
                    <TableCell>
                      {contribution.availabilityAccount?.accountName || '—'}
                    </TableCell>
                    <TableCell align="right" className="font-mono tabular-nums font-bold">
                      {formatCurrency(contribution.amount, symbol)}
                    </TableCell>
                    <TableCell>
                      <ContributionStatusBadge
                        status={contribution.status}
                        label={
                          copy.statuses[contribution.status] ||
                          contribution.status
                        }
                      />
                    </TableCell>
                    <TableCell align="right" nowrap>
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="outline"
                          size="xs"
                          icon={<Eye className="h-3.5 w-3.5" />}
                          onClick={() => onView(contribution)}
                        >
                          {copy.table.view}
                        </Button>
                        {contribution.status === 'PENDING_VERIFICATION' && (
                          <>
                            <Button
                              variant="success"
                              size="xs"
                              icon={<Check className="h-3.5 w-3.5" />}
                              onClick={() => onApprove(contribution)}
                            >
                              {copy.actions.approve}
                            </Button>
                            <Button
                              variant="danger"
                              size="xs"
                              icon={<X className="h-3.5 w-3.5" />}
                              onClick={() => onReject(contribution)}
                            >
                              {copy.actions.reject}
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </DataTable>
    </div>
  );
};
