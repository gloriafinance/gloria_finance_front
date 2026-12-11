import { HandCoins } from 'lucide-react';
import React from 'react';
import { useContributionQuery } from '../../hooks/useContributionsQueries';
import type { ContributionCopy } from '../../i18n/contributions';
import { formatCurrency, formatDateDDMMYYYY } from '../../lib/formatters';
import {
  Button,
  EmptyState,
  LoadingState,
  Modal,
} from '../ui';
import { ContributionStatusBadge } from './ContributionStatusBadge';

interface ContributionDetailModalProps {
  contributionId: string | null;
  copy: ContributionCopy;
  defaultSymbol: string;
  onClose: () => void;
}

const DetailField: React.FC<{
  label: string;
  value: React.ReactNode;
  className?: string;
}> = ({ label, value, className = '' }) => (
  <div className={className}>
    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
      {label}
    </p>
    <div className="mt-0.5 text-sm font-semibold text-slate-800 dark:text-slate-100">
      {value}
    </div>
  </div>
);

export const ContributionDetailModal: React.FC<
  ContributionDetailModalProps
> = ({ contributionId, copy, defaultSymbol, onClose }) => {
  const detailQuery = useContributionQuery(contributionId);
  const contribution = detailQuery.data;
  const receiptUrl = contribution?.bankTransferReceipt?.trim() ?? '';
  const isPdf =
    receiptUrl.toLowerCase().includes('.pdf') ||
    receiptUrl.startsWith('data:application/pdf');

  return (
    <Modal
      isOpen={Boolean(contributionId)}
      onClose={onClose}
      size="2xl"
      closeOnBackdropClick={false}
    >
      <Modal.Header
        title={copy.detail.title}
        subtitle={copy.detail.subtitle}
        icon={<HandCoins className="h-5 w-5" />}
        onClose={onClose}
      />

      <Modal.Body>
        {detailQuery.isLoading ? (
          <LoadingState compact title={copy.detail.loading} />
        ) : detailQuery.isError ? (
          <EmptyState
            title={copy.detail.error}
            description={
              detailQuery.error instanceof Error
                ? detailQuery.error.message
                : undefined
            }
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => void detailQuery.refetch()}
              >
                {copy.detail.retry}
              </Button>
            }
          />
        ) : contribution ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {copy.detail.amount}
                </p>
                <p className="text-2xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
                  {formatCurrency(
                    contribution.amount,
                    contribution.availabilityAccount?.symbol || defaultSymbol
                  )}
                </p>
              </div>
              <ContributionStatusBadge
                status={contribution.status}
                label={
                  copy.statuses[contribution.status] || contribution.status
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <DetailField
                label={copy.detail.member}
                value={contribution.member?.name || '—'}
              />
              <DetailField
                label={copy.detail.concept}
                value={contribution.financeConcept?.name || '—'}
              />
              <DetailField
                label={copy.detail.account}
                value={contribution.availabilityAccount?.accountName || '—'}
              />
              <DetailField
                label={copy.detail.date}
                value={formatDateDDMMYYYY(
                  contribution.paidAt || contribution.createdAt
                )}
              />
              <DetailField
                label={copy.detail.id}
                value={
                  <p className="break-all font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    {contribution.contributionId}
                  </p>
                }
                className="sm:col-span-2"
              />
              <div className="sm:col-span-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {copy.detail.receipt}
                </p>
                {receiptUrl ? (
                  isPdf ? (
                    <div className="mt-2 h-[52vh] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-inner dark:border-slate-700 dark:bg-slate-950">
                      <iframe
                        src={`${receiptUrl}#toolbar=1`}
                        title={copy.detail.receipt}
                        className="h-full w-full"
                      />
                    </div>
                  ) : (
                    <div className="mt-2 flex max-h-[52vh] items-center justify-center overflow-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-inner dark:border-slate-700 dark:bg-slate-950">
                      <img
                        src={receiptUrl}
                        alt={copy.detail.receipt}
                        className="max-h-[48vh] max-w-full rounded-xl object-contain"
                      />
                    </div>
                  )
                ) : (
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {copy.detail.noReceipt}
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <EmptyState title={copy.detail.notFound} />
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline" size="md" onClick={onClose}>
          {copy.detail.close}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
