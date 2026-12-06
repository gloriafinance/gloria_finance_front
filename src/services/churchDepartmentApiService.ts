/**
 * Church Department API Service
 * Docs: https://api.gloriafinance.com.br/docs#tag/church
 * - GET    /api/v1/church/department/list
 * - POST   /api/v1/church/department
 * - GET    /api/v1/church/department/{departmentId}
 * - PUT    /api/v1/church/department/{departmentId}
 * - PATCH  /api/v1/church/department/{departmentId}/status
 */
import { gloriaApiFetch } from './dashboardApiService';

export interface ChurchDepartmentLeader {
  memberId: string;
  name: string;
  role: string;
}

export interface ChurchDepartment {
  departmentId: string;
  churchId: string;
  name: string;
  description?: string;
  isActive: boolean;
  leaders: ChurchDepartmentLeader[];
  createdAt?: string;
  createdByUserId?: string;
  updatedAt?: string;
  updatedByUserId?: string;
}

export interface ChurchDepartmentLeaderInput {
  memberId: string;
  role: string;
}

export interface ChurchDepartmentListParams {
  page?: number;
  perPage?: number;
  search?: string;
  isActive?: boolean;
}

export interface ChurchDepartmentListResponse {
  count: number;
  nextPag: number | null;
  results: ChurchDepartment[];
}

export interface CreateChurchDepartmentInput {
  name: string;
  description?: string;
  isActive?: boolean;
  leaders?: ChurchDepartmentLeaderInput[];
}

export type UpdateChurchDepartmentInput = CreateChurchDepartmentInput;

function normalizeLeader(raw: any): ChurchDepartmentLeader | null {
  if (!raw || typeof raw !== 'object') return null;

  const memberId = String(raw.memberId ?? '').trim();
  const name = String(raw.name ?? '').trim();
  const role = String(raw.role ?? '').trim();

  if (!memberId || !name || !role) return null;

  return { memberId, name, role };
}

function normalizeDepartment(raw: any): ChurchDepartment | null {
  if (!raw || typeof raw !== 'object') return null;

  const departmentId = String(raw.departmentId ?? raw.id ?? '').trim();
  const name = String(raw.name ?? '').trim();

  if (!departmentId || !name) return null;

  const leaders = Array.isArray(raw.leaders)
    ? raw.leaders
        .map((leader: any) => normalizeLeader(leader))
        .filter((leader: ChurchDepartmentLeader | null): leader is ChurchDepartmentLeader =>
          Boolean(leader)
        )
    : [];

  return {
    departmentId,
    churchId: String(raw.churchId ?? '').trim(),
    name,
    description: String(raw.description ?? '').trim() || undefined,
    isActive: raw.isActive !== false,
    leaders,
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

function normalizeDepartmentList(raw: any): ChurchDepartment[] {
  const list = Array.isArray(raw) ? raw : Array.isArray(raw?.results) ? raw.results : [];

  return list
    .map((item: any) => normalizeDepartment(item))
    .filter((item: ChurchDepartment | null): item is ChurchDepartment =>
      Boolean(item)
    );
}

interface ChurchDepartmentRequestBody {
  name: string;
  description?: string;
  isActive?: boolean;
  leaders?: Array<{ memberId: string; role: string }>;
}

function toPayload(input: CreateChurchDepartmentInput): ChurchDepartmentRequestBody {
  const body: ChurchDepartmentRequestBody = {
    name: input.name.trim(),
    description: input.description?.trim() || undefined,
    isActive: input.isActive,
  };

  // `leaders` is optional in the API contract: only send it when the
  // caller actually assigned leaders, never as an empty array.
  const leaders = input.leaders ?? [];
  if (leaders.length > 0) {
    body.leaders = leaders.map((leader) => ({
      memberId: leader.memberId,
      role: leader.role.trim(),
    }));
  }

  return body;
}

export const ChurchDepartmentApiService = {
  async list(
    params: ChurchDepartmentListParams = {}
  ): Promise<ChurchDepartmentListResponse> {
    const page = params.page && params.page > 0 ? Math.floor(params.page) : 1;
    const perPage =
      params.perPage && params.perPage > 0 ? Math.floor(params.perPage) : 10;

    const searchParams = new URLSearchParams({
      page: String(page),
      perPage: String(perPage),
    });

    if (params.search?.trim()) searchParams.set('search', params.search.trim());
    if (typeof params.isActive === 'boolean') {
      searchParams.set('isActive', String(params.isActive));
    }

    const raw = await gloriaApiFetch<any>(
      `/api/v1/church/department/list?${searchParams.toString()}`
    );

    const results = normalizeDepartmentList(raw);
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

  async getById(departmentId: string): Promise<ChurchDepartment> {
    const raw = await gloriaApiFetch<any>(
      `/api/v1/church/department/${encodeURIComponent(departmentId)}`
    );

    const department = normalizeDepartment(raw);
    if (!department) {
      throw new Error('Departamento inválido retornado pela API.');
    }

    return department;
  },

  async create(input: CreateChurchDepartmentInput): Promise<ChurchDepartment> {
    const raw = await gloriaApiFetch<any>('/api/v1/church/department', {
      method: 'POST',
      body: JSON.stringify(toPayload(input)),
    });

    const department = normalizeDepartment(raw);
    if (!department) {
      throw new Error('Departamento inválido retornado pela API.');
    }

    return department;
  },

  async update(
    departmentId: string,
    input: UpdateChurchDepartmentInput
  ): Promise<ChurchDepartment> {
    const raw = await gloriaApiFetch<any>(
      `/api/v1/church/department/${encodeURIComponent(departmentId)}`,
      {
        method: 'PUT',
        body: JSON.stringify(toPayload(input)),
      }
    );

    const department = normalizeDepartment(raw);
    if (!department) {
      throw new Error('Departamento inválido retornado pela API.');
    }

    return department;
  },

  async changeStatus(
    departmentId: string,
    isActive: boolean
  ): Promise<ChurchDepartment> {
    const raw = await gloriaApiFetch<any>(
      `/api/v1/church/department/${encodeURIComponent(departmentId)}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ isActive }),
      }
    );

    const department = normalizeDepartment(raw);
    if (!department) {
      throw new Error('Departamento inválido retornado pela API.');
    }

    return department;
  },
};
