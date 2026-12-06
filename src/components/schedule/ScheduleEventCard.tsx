import {
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  Eye,
  MapPin,
  PauseCircle,
  Pencil,
  Send,
  User,
  XCircle,
} from 'lucide-react';
import React from 'react';
import { useTranslation } from '../../i18n/useTranslation';
import {
  formatScheduleDate,
  formatScheduleTimeRange,
} from '../../lib/scheduleFormatters';
import {
  getScheduleStatusMeta,
  getScheduleTypeLabel,
  getScheduleTypeVariant,
  getScheduleVisibilityLabel,
  SCHEDULE_STATUS_TRANSITIONS,
} from '../../lib/scheduleMeta';
import type {
  ScheduleEvent,
  ScheduleEventStatus,
} from '../../services/scheduleApiService';
import { Badge, Button } from '../ui';

interface ScheduleEventCardProps {
  event: ScheduleEvent;
  onEdit?: (event: ScheduleEvent) => void;
  onChangeStatus?: (event: ScheduleEvent, status: ScheduleEventStatus) => void;
  isStatusLoading?: boolean;
}

const Meta: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({
  icon,
  children,
}) => (
  <span className="inline-flex items-center gap-1.5 min-w-0">
    <span className="text-slate-400 dark:text-slate-500 shrink-0">
      {icon}
    </span>
    <span className="truncate">{children}</span>
  </span>
);

export const ScheduleEventCard: React.FC<ScheduleEventCardProps> = ({
  event,
  onEdit,
  onChangeStatus,
  isStatusLoading = false,
}) => {
  const { t, currentLang } = useTranslation();

  const status = getScheduleStatusMeta(t.schedule, event.status);

  const statusActions: Record<
    Exclude<ScheduleEventStatus, 'DRAFT'>,
    {
      label: string;
      variant: 'success' | 'warning' | 'danger' | 'info';
      icon: React.ReactNode;
    }
  > = {
    PUBLISHED: {
      label: t.schedule.actionPublish,
      variant: 'success',
      icon: <Send className="w-3.5 h-3.5" />,
    },
    SUSPENDED: {
      label: t.schedule.actionSuspend,
      variant: 'warning',
      icon: <PauseCircle className="w-3.5 h-3.5" />,
    },
    CANCELLED: {
      label: t.schedule.actionCancel,
      variant: 'danger',
      icon: <XCircle className="w-3.5 h-3.5" />,
    },
    COMPLETED: {
      label: t.schedule.actionComplete,
      variant: 'info',
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    },
  };

  const availableStatusActions = onChangeStatus
    ? (SCHEDULE_STATUS_TRANSITIONS[event.status] ?? []).filter(
        (next): next is Exclude<ScheduleEventStatus, 'DRAFT'> =>
          next !== 'DRAFT'
      )
    : [];
  const typeLabel = getScheduleTypeLabel(t.schedule, event.type);
  const typeVariant = getScheduleTypeVariant(event.type);
  const visibilityLabel = getScheduleVisibilityLabel(
    t.schedule,
    event.visibility
  );

  const dateLabel = formatScheduleDate(
    event.startsAt,
    event.timezone,
    currentLang
  );
  const timeLabel = formatScheduleTimeRange(
    event.startsAt,
    event.endsAt,
    event.timezone,
    currentLang
  );

  const locationName = event.location?.name?.trim() || t.schedule.noLocation;
  const preacherName = event.preacher?.name?.trim();

  return (
    <article className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow space-y-4">
      <div className="space-y-1.5 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant={typeVariant} size="xs">
            {typeLabel}
          </Badge>
          <Badge variant={status.variant} size="xs">
            {status.label}
          </Badge>
          <h3
            className="text-base font-bold text-slate-900 dark:text-white truncate"
            title={event.title}
          >
            {event.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <Meta icon={<CalendarDays className="w-3.5 h-3.5" />}>
            {dateLabel}
          </Meta>
          <Meta icon={<Clock className="w-3.5 h-3.5" />}>{timeLabel}</Meta>
          <Meta icon={<User className="w-3.5 h-3.5" />}>
            {t.schedule.director}:{' '}
            <strong className="font-semibold text-slate-700 dark:text-slate-200">
              {event.director.name}
            </strong>
          </Meta>
          {preacherName && (
            <Meta icon={<BookOpen className="w-3.5 h-3.5" />}>
              {t.schedule.preacher}: {preacherName}
            </Meta>
          )}
          <Meta icon={<MapPin className="w-3.5 h-3.5" />}>
            {locationName}
          </Meta>
          <Meta icon={<Eye className="w-3.5 h-3.5" />}>
            {visibilityLabel}
          </Meta>
        </div>
      </div>

      {event.teams.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {event.teams.map((team) => (
            <div
              key={team.departmentId}
              className="rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/70 p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Building2 className="w-3 h-3 text-[#462371] dark:text-purple-300 shrink-0" />
                  <p
                    className="text-[10px] font-bold uppercase tracking-wider text-[#462371] dark:text-purple-300 truncate"
                    title={team.departmentName}
                  >
                    {team.departmentName}
                  </p>
                </div>
                <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 shrink-0">
                  {team.participants.length}
                </span>
              </div>

              {team.participants.length > 0 ? (
                <ul className="space-y-0.5">
                  {team.participants.map((participant, index) => (
                    <li
                      key={index}
                      className="flex items-baseline gap-1.5 text-[11px] min-w-0"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#462371] dark:bg-purple-300 shrink-0 mt-1.5" />
                      <span className="text-slate-700 dark:text-slate-200 truncate">
                        {participant.name}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[11px] italic text-slate-400 dark:text-slate-500">
                  {t.schedule.noParticipants}
                </p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-[11px] text-slate-400 dark:text-slate-500">
          {t.schedule.noTeams}
        </p>
      )}

      {(onEdit || availableStatusActions.length > 0) && (
        <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          {onEdit && (
            <Button
              variant="primary"
              size="xs"
              icon={<Pencil className="w-3.5 h-3.5" />}
              onClick={() => onEdit(event)}
              disabled={isStatusLoading}
            >
              {t.schedule.editEvent}
            </Button>
          )}
          {availableStatusActions.map((nextStatus) => {
            const action = statusActions[nextStatus];
            return (
              <Button
                key={nextStatus}
                variant={action.variant}
                size="xs"
                icon={action.icon}
                onClick={() => onChangeStatus?.(event, nextStatus)}
                disabled={isStatusLoading}
              >
                {action.label}
              </Button>
            );
          })}
        </div>
      )}
    </article>
  );
};
