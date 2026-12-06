/**
 * Schedule API Service
 * Docs: https://api.gloriafinance.com.br/docs#tag/Schedule
 * - GET    /api/v1/schedule
 * - POST   /api/v1/schedule
 * - GET    /api/v1/schedule/{scheduleId}
 * - PUT    /api/v1/schedule/{scheduleId}
 * - PATCH  /api/v1/schedule/{scheduleId}/status
 */
import { gloriaApiFetch } from './dashboardApiService';

export type ScheduleEventType =
  | 'SUNDAY_SERVICE'
  | 'BIBLE_STUDY'
  | 'YOUTH_MEETING'
  | 'WOMEN_MEETING'
  | 'MEN_MEETING'
  | 'CHILDREN_MEETING'
  | 'PRAYER_VIGIL'
  | 'REHEARSAL'
  | 'CELL'
  | 'MINISTRY_MEETING'
  | 'SPECIAL_EVENT'
  | 'OTHER';

export type ScheduleEventVisibility = 'PUBLIC' | 'INTERNAL_LEADERS';

export type ScheduleEventStatus =
  | 'DRAFT'
  | 'PUBLISHED'
  | 'SUSPENDED'
  | 'CANCELLED'
  | 'COMPLETED';

export interface ScheduleLocation {
  name: string;
}

export interface SchedulePersonRef {
  memberId?: string;
  name: string;
}

export type ScheduleParticipant = SchedulePersonRef;

export interface ScheduleTeam {
  departmentId: string;
  departmentName: string;
  participants: ScheduleParticipant[];
}

export interface ScheduleEvent {
  scheduleId: string;
  churchId: string;
  type: ScheduleEventType;
  title: string;
  description?: string;
  startsAt: string;
  endsAt: string;
  timezone: string;
  location: ScheduleLocation;
  director: SchedulePersonRef;
  preacher?: SchedulePersonRef;
  teams: ScheduleTeam[];
  visibility: ScheduleEventVisibility;
  status: ScheduleEventStatus;
  createdAt?: string;
  createdByUserId?: string;
  updatedAt?: string;
  updatedByUserId?: string;
}

export interface ScheduleEventInput {
  type: ScheduleEventType;
  title: string;
  description?: string;
  startsAt: string;
  endsAt: string;
  timezone: string;
  location: ScheduleLocation;
  director: SchedulePersonRef;
  preacher?: SchedulePersonRef;
  teams: ScheduleTeam[];
  visibility: ScheduleEventVisibility;
}

export type CreateScheduleEventInput = ScheduleEventInput;
export type UpdateScheduleEventInput = ScheduleEventInput;

export interface ScheduleEventListParams {
  page?: number;
  perPage?: number;
  type?: ScheduleEventType;
  visibility?: ScheduleEventVisibility;
  status?: ScheduleEventStatus;
  from?: string;
  to?: string;
}

export interface ScheduleEventListResponse {
  count: number;
  nextPag: number | null;
  results: ScheduleEvent[];
}

function normalizePersonRef(raw: any): SchedulePersonRef | null {
  if (!raw || typeof raw !== 'object') return null;

  const name = String(raw.name ?? '').trim();
  if (!name) return null;

  const memberId = String(raw.memberId ?? '').trim() || undefined;
  return { memberId, name };
}

function normalizeParticipant(raw: any): ScheduleParticipant | null {
  return normalizePersonRef(raw);
}

function normalizeTeam(raw: any): ScheduleTeam | null {
  if (!raw || typeof raw !== 'object') return null;

  const departmentId = String(raw.departmentId ?? '').trim();
  const departmentName = String(raw.departmentName ?? '').trim();
  if (!departmentId || !departmentName) return null;

  const participants = Array.isArray(raw.participants)
    ? raw.participants
        .map((participant: any) => normalizeParticipant(participant))
        .filter(
          (participant: ScheduleParticipant | null): participant is ScheduleParticipant =>
            Boolean(participant)
        )
    : [];

  return { departmentId, departmentName, participants };
}

function normalizeScheduleEvent(raw: any): ScheduleEvent | null {
  if (!raw || typeof raw !== 'object') return null;

  const scheduleId = String(raw.scheduleId ?? '').trim();
  const title = String(raw.title ?? '').trim();
  const startsAt = String(raw.startsAt ?? '').trim();
  const endsAt = String(raw.endsAt ?? '').trim();
  const director = normalizePersonRef(raw.director);

  if (!scheduleId || !title || !startsAt || !endsAt || !director) return null;

  const teams = Array.isArray(raw.teams)
    ? raw.teams
        .map((team: any) => normalizeTeam(team))
        .filter((team: ScheduleTeam | null): team is ScheduleTeam => Boolean(team))
    : [];

  return {
    scheduleId,
    churchId: String(raw.churchId ?? '').trim(),
    type: raw.type as ScheduleEventType,
    title,
    description: String(raw.description ?? '').trim() || undefined,
    startsAt,
    endsAt,
    timezone: String(raw.timezone ?? '').trim(),
    location: {
      name: String(raw.location?.name ?? '').trim(),
    },
    director,
    preacher: normalizePersonRef(raw.preacher) ?? undefined,
    teams,
    visibility: raw.visibility as ScheduleEventVisibility,
    status: raw.status as ScheduleEventStatus,
    createdAt: raw.createdAt ? String(raw.createdAt) : undefined,
    createdByUserId: raw.createdByUserId
      ? String(raw.createdByUserId)
      : undefined,
    updatedAt: raw.updatedAt ? String(raw.updatedAt) : undefined,
    updatedByUserId: raw.updatedByUserId
      ? String(raw.updatedByUserId)
      : undefined,
  };
}

function toPayload(input: ScheduleEventInput) {
  const preacher = input.preacher?.name?.trim()
    ? {
        memberId: input.preacher.memberId?.trim() || undefined,
        name: input.preacher.name.trim(),
      }
    : undefined;

  return {
    type: input.type,
    title: input.title.trim(),
    description: input.description?.trim() || undefined,
    startsAt: input.startsAt,
    endsAt: input.endsAt,
    timezone: input.timezone.trim(),
    location: {
      name: input.location.name.trim(),
    },
    director: {
      memberId: input.director.memberId?.trim() || undefined,
      name: input.director.name.trim(),
    },
    preacher,
    teams: input.teams.map((team) => ({
      departmentId: team.departmentId,
      departmentName: team.departmentName,
      participants: team.participants
        .map((participant) => ({
          memberId: participant.memberId?.trim() || undefined,
          name: participant.name.trim(),
        }))
        .filter((participant) => participant.name),
    })),
    visibility: input.visibility,
  };
}

export const ScheduleApiService = {
  async list(
    params: ScheduleEventListParams = {}
  ): Promise<ScheduleEventListResponse> {
    const page = params.page && params.page > 0 ? Math.floor(params.page) : 1;
    const perPage =
      params.perPage && params.perPage > 0 ? Math.floor(params.perPage) : 10;

    const searchParams = new URLSearchParams({
      page: String(page),
      perPage: String(perPage),
    });

    if (params.type) searchParams.set('type', params.type);
    if (params.visibility) searchParams.set('visibility', params.visibility);
    if (params.status) searchParams.set('status', params.status);
    if (params.from) searchParams.set('from', params.from);
    if (params.to) searchParams.set('to', params.to);

    const raw = await gloriaApiFetch<any>(
      `/api/v1/schedule?${searchParams.toString()}`
    );

    const results = Array.isArray(raw?.results)
      ? raw.results
          .map((item: any) => normalizeScheduleEvent(item))
          .filter((item: ScheduleEvent | null): item is ScheduleEvent =>
            Boolean(item)
          )
      : [];

    const rawCount = raw?.count != null ? Number(raw.count) : Number.NaN;
    const count =
      Number.isFinite(rawCount) && rawCount >= 0 ? rawCount : results.length;

    const nextPagRaw = raw?.nextPag;
    const parsedNextPag =
      typeof nextPagRaw === 'number' ? nextPagRaw : Number(nextPagRaw);
    const nextPag =
      Number.isFinite(parsedNextPag) && parsedNextPag > 0
        ? parsedNextPag
        : null;

    return { count, nextPag, results };
  },

  async getById(scheduleId: string): Promise<ScheduleEvent> {
    const raw = await gloriaApiFetch<any>(
      `/api/v1/schedule/${encodeURIComponent(scheduleId)}`
    );

    const event = normalizeScheduleEvent(raw);
    if (!event) {
      throw new Error('Evento de agenda inválido retornado pela API.');
    }

    return event;
  },

  async create(input: CreateScheduleEventInput): Promise<ScheduleEvent> {
    const raw = await gloriaApiFetch<any>('/api/v1/schedule', {
      method: 'POST',
      body: JSON.stringify(toPayload(input)),
    });

    const event = normalizeScheduleEvent(raw);
    if (!event) {
      throw new Error('Evento de agenda inválido retornado pela API.');
    }

    return event;
  },

  async update(
    scheduleId: string,
    input: UpdateScheduleEventInput
  ): Promise<ScheduleEvent> {
    const raw = await gloriaApiFetch<any>(
      `/api/v1/schedule/${encodeURIComponent(scheduleId)}`,
      {
        method: 'PUT',
        body: JSON.stringify(toPayload(input)),
      }
    );

    const event = normalizeScheduleEvent(raw);
    if (!event) {
      throw new Error('Evento de agenda inválido retornado pela API.');
    }

    return event;
  },

  async changeStatus(
    scheduleId: string,
    status: ScheduleEventStatus
  ): Promise<ScheduleEvent> {
    const raw = await gloriaApiFetch<any>(
      `/api/v1/schedule/${encodeURIComponent(scheduleId)}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }
    );

    const event = normalizeScheduleEvent(raw);
    if (!event) {
      throw new Error('Evento de agenda inválido retornado pela API.');
    }

    return event;
  },
};
