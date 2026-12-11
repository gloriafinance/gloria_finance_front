import {
  Award,
  CalendarDays,
  Check,
  Eye,
  Mail,
  MapPin,
  Pencil,
  Phone,
  X,
} from 'lucide-react';
import React from 'react';
import { useTranslation } from '../../i18n/useTranslation';
import { formatDateDDMMYYYY } from '../../lib/formatters';
import { ChurchMember } from '../../services/memberApiService';
import { Badge, Button } from '../ui';

interface MemberCardProps {
  member: ChurchMember;
  dateLabel: string;
  dateValue?: string;
  onEdit?: (member: ChurchMember) => void;
  onView?: (member: ChurchMember) => void;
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

export const MemberCard: React.FC<MemberCardProps> = ({
  member,
  dateLabel,
  dateValue,
  onEdit,
  onView,
  onApprove,
  onReject,
}) => {
  const { t } = useTranslation();

  const statusMeta = (() => {
    switch (member.status.toUpperCase()) {
      case 'APPROVED':
        return { label: t.members.statusApproved, variant: 'success' as const };
      case 'PENDING_REVIEW':
        return { label: t.members.statusPending, variant: 'warning' as const };
      case 'INACTIVE':
        return { label: t.members.statusInactive, variant: 'neutral' as const };
      default:
        return { label: t.members.statusUnknown, variant: 'neutral' as const };
    }
  })();

  const dates = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-500 dark:text-slate-400 min-w-0">
      <span className="flex items-center gap-1.5">
        <CalendarDays className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        {dateLabel} {formatDateDDMMYYYY(dateValue)}
      </span>
      {member.birthdate && !member.birthdate.startsWith('1900-01-01') && (
        <span className="flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {t.members.birthdate} {formatDateDDMMYYYY(member.birthdate)}
        </span>
      )}
    </div>
  );

  return (
    <article className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-11 h-11 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-[#462371] dark:text-purple-300 font-black text-sm flex items-center justify-center border border-purple-200 dark:border-purple-900/60 shrink-0 overflow-hidden">
            <span>{getInitials(member.name)}</span>
            {member.photoUrl && (
              <img
                src={member.photoUrl}
                alt={member.name}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
            )}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {member.name}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {member.dni
                ? `${t.members.dni}: ${member.dni}`
                : t.members.noDni}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1 shrink-0">
          <Badge variant={statusMeta.variant} size="xs">
            {statusMeta.label}
          </Badge>
          {member.isTreasurer && (
            <Badge
              variant="purple"
              size="xs"
              icon={<Award className="w-3 h-3" />}
            >
              {t.members.treasurer}
            </Badge>
          )}
        </div>
      </div>

      <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2 min-w-0">
          <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate">
            {member.email || t.members.noEmail}
          </span>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate">
            {member.phone || t.members.noPhone}
          </span>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate">
            {member.address || t.members.noAddress}
          </span>
        </div>
      </div>

      <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800">
        {onEdit ? (
          <div className="flex items-center justify-between gap-3">
            {dates}
            <Button
              variant="primary"
              size="xs"
              icon={<Pencil className="w-3 h-3" />}
              onClick={() => onEdit(member)}
              className="shrink-0"
            >
              {t.members.edit}
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {dates}
            {(onView || onApprove || onReject) && (
              <div className="flex flex-wrap items-center justify-end gap-2">
                {onView && (
                  <Button
                    variant="outline"
                    size="xs"
                    icon={<Eye className="w-3 h-3" />}
                    onClick={() => onView(member)}
                  >
                    {t.members.viewDetails}
                  </Button>
                )}
                {onReject && (
                  <Button
                    variant="danger"
                    size="xs"
                    icon={<X className="w-3 h-3" />}
                    onClick={() => onReject(member)}
                  >
                    {t.members.reject}
                  </Button>
                )}
                {onApprove && (
                  <Button
                    variant="success"
                    size="xs"
                    icon={<Check className="w-3 h-3" />}
                    onClick={() => onApprove(member)}
                  >
                    {t.members.approve}
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
