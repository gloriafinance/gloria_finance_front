import {
  AlertTriangle,
  Check,
  Eye,
  RefreshCw,
  X,
} from 'lucide-react';
import React from 'react';
import { usePendingReviewMemberQuery } from '../../hooks/useMemberApiQueries';
import { useTranslation } from '../../i18n/useTranslation';
import { formatDateDDMMYYYY } from '../../lib/formatters';
import {
  ChurchMember,
  ChurchMemberAddressDetails,
} from '../../services/memberApiService';
import { Badge, Button, LoadingState, Modal } from '../ui';

interface ViewPendingMemberModalProps {
  member: ChurchMember;
  isOpen: boolean;
  onClose: () => void;
  onApprove?: (member: ChurchMember) => void;
  onReject?: (member: ChurchMember) => void;
}

const getInitials = (name: string): string => {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
  return initials || '?';
};

const DetailSection: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <section className="space-y-3">
    <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#462371] dark:text-purple-300">
      {title}
    </h3>
    <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30 sm:grid-cols-2">
      {children}
    </div>
  </section>
);

const DetailItem: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <div className="min-w-0 space-y-0.5">
    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
      {label}
    </p>
    <p className="break-words text-xs font-medium text-slate-800 dark:text-slate-200">
      {value}
    </p>
  </div>
);

/**
 * Complete pending-review profile, loaded from the detail endpoint. That
 * endpoint signs the profile photo, so it can be displayed even when the list
 * response only exposes the internal storage path.
 */
export const ViewPendingMemberModal: React.FC<
  ViewPendingMemberModalProps
> = ({ member, isOpen, onClose, onApprove, onReject }) => {
  const { t } = useTranslation();
  const detailQuery = usePendingReviewMemberQuery(member.memberId, isOpen);
  const detail = detailQuery.data;
  const noData = t.members.detailNoData;

  const text = (value?: string): string =>
    value && value.trim() ? value : noData;

  const date = (value?: string): string => {
    if (!value || value.startsWith('1900-01-01')) return noData;
    return formatDateDDMMYYYY(value);
  };

  const gender = (() => {
    switch (detail?.gender) {
      case 'MALE':
        return t.members.genderMale;
      case 'FEMALE':
        return t.members.genderFemale;
      case 'NOT_INFORMED':
        return t.members.genderNotInformed;
      default:
        return noData;
    }
  })();

  const address: ChurchMemberAddressDetails | undefined =
    detail?.addressDetails;
  const hasAddress = Boolean(
    address &&
      Object.values(address).some(
        (value) => typeof value === 'string' && value.trim().length > 0
      )
  );

  const consent = detail?.lgpdConsent;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <Modal.Header
        title={t.members.pendingDetailTitle}
        subtitle={t.members.pendingDetailSubtitle}
        icon={<Eye className="w-5 h-5" />}
        onClose={onClose}
      />

      <Modal.Body>
        {detailQuery.isLoading ? (
          <LoadingState title={t.members.pendingLoading} compact />
        ) : detailQuery.isError ? (
          <div className="space-y-3 py-8 text-center" role="alert">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.members.pendingErrorTitle}
              </h3>
              <p className="mx-auto max-w-sm text-xs text-slate-500 dark:text-slate-400">
                {detailQuery.error instanceof Error
                  ? detailQuery.error.message
                  : t.members.pendingErrorDescription}
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              icon={<RefreshCw className="h-3.5 w-3.5" />}
              isLoading={detailQuery.isFetching}
              onClick={() => void detailQuery.refetch()}
            >
              {t.members.retry}
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:text-left">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-purple-200 bg-purple-100 text-lg font-black text-[#462371] dark:border-purple-900/60 dark:bg-purple-950/60 dark:text-purple-300">
                <div className="flex h-full w-full items-center justify-center">
                  {getInitials(detail?.name || member.name)}
                </div>
                {detail?.photoUrl && (
                  <img
                    src={detail.photoUrl}
                    alt={detail.name || member.name}
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';
                    }}
                  />
                )}
              </div>

              <div className="min-w-0 space-y-1">
                <h3 className="truncate text-lg font-black text-slate-900 dark:text-white">
                  {detail?.name || member.name}
                </h3>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <Badge variant="warning" size="xs">
                    {t.members.statusPending}
                  </Badge>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t.members.dni}: {text(detail?.dni)}
                  </p>
                </div>
              </div>
            </div>

            <DetailSection title={t.members.detailPersonalData}>
              <DetailItem label={t.members.fullName} value={text(detail?.name)} />
              <DetailItem label={t.members.dni} value={text(detail?.dni)} />
              <DetailItem
                label={t.members.birthdate}
                value={date(detail?.birthdate)}
              />
              <DetailItem label={t.members.gender} value={gender} />
              <DetailItem label={t.members.email} value={text(detail?.email)} />
              <DetailItem label={t.members.phone} value={text(detail?.phone)} />
            </DetailSection>

            <DetailSection title={t.members.detailAddressData}>
              {hasAddress ? (
                <>
                  <DetailItem
                    label={t.members.addressStreet}
                    value={text(address?.street)}
                  />
                  <DetailItem
                    label={t.members.addressNumber}
                    value={text(address?.number)}
                  />
                  <DetailItem
                    label={t.members.addressComplement}
                    value={text(address?.complement)}
                  />
                  <DetailItem
                    label={t.members.addressDistrict}
                    value={text(address?.district)}
                  />
                  <DetailItem
                    label={t.members.addressCity}
                    value={text(address?.city)}
                  />
                  <DetailItem
                    label={t.members.addressState}
                    value={text(address?.state)}
                  />
                  <DetailItem
                    label={t.members.addressZipCode}
                    value={text(address?.zipCode)}
                  />
                </>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400 sm:col-span-2">
                  {noData}
                </p>
              )}
            </DetailSection>

            <DetailSection title={t.members.detailMembershipData}>
              <DetailItem
                label={t.members.pendingRegisteredAt}
                value={date(detail?.createdAt)}
              />
              <DetailItem
                label={t.members.conversionDate}
                value={date(detail?.conversionDate)}
              />
              <DetailItem
                label={t.members.baptismDate}
                value={date(detail?.baptismDate)}
              />
            </DetailSection>

            <DetailSection title={t.members.detailConsentData}>
              <div className="min-w-0 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {t.members.statusLabel}
                </p>
                <Badge
                  variant={consent?.accepted ? 'success' : 'neutral'}
                  size="xs"
                >
                  {consent?.accepted
                    ? t.members.lgpdConsentAccepted
                    : t.members.lgpdConsentRejected}
                </Badge>
              </div>
              <DetailItem
                label={t.members.lgpdConsentAt}
                value={date(consent?.acceptedAt)}
              />
              <DetailItem
                label={t.members.lgpdConsentSource}
                value={text(consent?.source)}
              />
            </DetailSection>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer className="flex-wrap">
        <Button variant="outline" size="md" onClick={onClose}>
          {t.common.close}
        </Button>

        {!detailQuery.isLoading && !detailQuery.isError && (
          <>
            {onReject && (
              <Button
                variant="danger"
                size="md"
                icon={<X className="h-4 w-4" />}
                onClick={() => {
                  onClose();
                  onReject(member);
                }}
              >
                {t.members.reject}
              </Button>
            )}
            {onApprove && (
              <Button
                variant="success"
                size="md"
                icon={<Check className="h-4 w-4" />}
                onClick={() => {
                  onClose();
                  onApprove(member);
                }}
              >
                {t.members.approve}
              </Button>
            )}
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
};
