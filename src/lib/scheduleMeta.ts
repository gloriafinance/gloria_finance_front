import type { Translations } from '../i18n/translations';
import type {
  ScheduleEventStatus,
  ScheduleEventType,
  ScheduleEventVisibility,
} from '../services/scheduleApiService';

export type ScheduleT = Translations['schedule'];
type ScheduleStringKey = {
  [K in keyof ScheduleT]: ScheduleT[K] extends string ? K : never;
}[keyof ScheduleT];
export type ScheduleBadgeVariant =
  | 'purple'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'
  | 'outline';

export const SCHEDULE_TYPES: ScheduleEventType[] = [
  'SUNDAY_SERVICE',
  'BIBLE_STUDY',
  'PRAYER_VIGIL',
  'REHEARSAL',
  'CELL',
  'SPECIAL_EVENT',
  'OTHER',
];

export const SCHEDULE_STATUSES: ScheduleEventStatus[] = [
  'DRAFT',
  'PUBLISHED',
  'SUSPENDED',
  'CANCELLED',
  'COMPLETED',
];

export const SCHEDULE_VISIBILITIES: ScheduleEventVisibility[] = [
  'PUBLIC',
  'INTERNAL_LEADERS',
];

/**
 * Allowed status transitions, mirrored from the API contract
 * (`ScheduleEvent.ALLOWED_STATUS_TRANSITIONS`).
 */
export const SCHEDULE_STATUS_TRANSITIONS: Record<
  ScheduleEventStatus,
  ScheduleEventStatus[]
> = {
  DRAFT: ['PUBLISHED', 'CANCELLED'],
  PUBLISHED: ['SUSPENDED', 'CANCELLED', 'COMPLETED'],
  SUSPENDED: ['PUBLISHED', 'CANCELLED'],
  CANCELLED: [],
  COMPLETED: [],
};

export const DEFAULT_SCHEDULE_TIMEZONE = 'America/Sao_Paulo';

const typeLabelKeys: Record<ScheduleEventType, ScheduleStringKey> = {
  SUNDAY_SERVICE: 'typeSundayService',
  BIBLE_STUDY: 'typeBibleStudy',
  YOUTH_MEETING: 'typeYouthMeeting',
  WOMEN_MEETING: 'typeWomenMeeting',
  MEN_MEETING: 'typeMenMeeting',
  CHILDREN_MEETING: 'typeChildrenMeeting',
  PRAYER_VIGIL: 'typePrayerVigil',
  REHEARSAL: 'typeRehearsal',
  CELL: 'typeCell',
  MINISTRY_MEETING: 'typeMinistryMeeting',
  SPECIAL_EVENT: 'typeSpecialEvent',
  OTHER: 'typeOther',
};

const typeVariants: Record<ScheduleEventType, ScheduleBadgeVariant> = {
  SUNDAY_SERVICE: 'purple',
  BIBLE_STUDY: 'info',
  YOUTH_MEETING: 'info',
  WOMEN_MEETING: 'purple',
  MEN_MEETING: 'purple',
  CHILDREN_MEETING: 'warning',
  PRAYER_VIGIL: 'warning',
  REHEARSAL: 'neutral',
  CELL: 'info',
  MINISTRY_MEETING: 'neutral',
  SPECIAL_EVENT: 'purple',
  OTHER: 'neutral',
};

const statusMeta: Record<
  ScheduleEventStatus,
  { key: ScheduleStringKey; variant: ScheduleBadgeVariant }
> = {
  DRAFT: { key: 'statusDraft', variant: 'neutral' },
  PUBLISHED: { key: 'statusPublished', variant: 'success' },
  SUSPENDED: { key: 'statusSuspended', variant: 'warning' },
  CANCELLED: { key: 'statusCancelled', variant: 'danger' },
  COMPLETED: { key: 'statusCompleted', variant: 'info' },
};

const visibilityLabelKeys: Record<
  ScheduleEventVisibility,
  ScheduleStringKey
> = {
  PUBLIC: 'visibilityPublic',
  INTERNAL_LEADERS: 'visibilityInternal',
};

export function getScheduleTypeLabel(
  t: ScheduleT,
  type: ScheduleEventType
): string {
  return t[typeLabelKeys[type]] ?? type;
}

export function getScheduleTypeVariant(
  type: ScheduleEventType
): ScheduleBadgeVariant {
  return typeVariants[type] ?? 'neutral';
}

export function getScheduleStatusMeta(
  t: ScheduleT,
  status: ScheduleEventStatus
): { label: string; variant: ScheduleBadgeVariant } {
  const meta = statusMeta[status];
  if (!meta) return { label: status, variant: 'neutral' };
  return { label: t[meta.key], variant: meta.variant };
}

export function getScheduleVisibilityLabel(
  t: ScheduleT,
  visibility: ScheduleEventVisibility
): string {
  return t[visibilityLabelKeys[visibility]] ?? visibility;
}
