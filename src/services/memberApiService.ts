/**
 * Church Member API Service
 * Docs: https://api.gloriafinance.com.br/docs#tag/member
 * - GET /api/v1/church/member/list  (page, perPage, churchId, regionId)
 * - GET /api/v1/church/member/pending-review  (page, perPage, churchId, regionId)
 * - GET /api/v1/church/member/all
 */
import { gloriaApiFetch } from './dashboardApiService';
import { formatToApiDate } from '../lib/formatters';
import { getGloriaPublicAppUrl } from '../lib/apiConfig';

export type ChurchMemberStatus =
  | 'PENDING_REVIEW'
  | 'APPROVED'
  | 'INACTIVE';

export interface ChurchMemberOption {
  memberId: string;
  name: string;
  dni: string;
  phone: string;
  email: string;
  address: string;
}

export interface ChurchMember extends ChurchMemberOption {
  status: ChurchMemberStatus | string;
  isTreasurer: boolean;
  birthdate?: string;
  conversionDate?: string;
  baptismDate?: string;
  photoUrl?: string;
  createdAt?: string;
}

export interface ChurchMemberAddressDetails {
  street?: string;
  number?: string;
  complement?: string;
  district?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

export interface ChurchMemberLgpdConsent {
  accepted: boolean;
  acceptedAt?: string;
  source?: string;
}

export interface ChurchMemberDetail extends ChurchMember {
  gender?: string;
  addressDetails?: ChurchMemberAddressDetails;
  lgpdConsent?: ChurchMemberLgpdConsent;
  isMinister?: boolean;
}

export interface ChurchMemberListParams {
  page?: number;
  perPage?: number;
  churchId?: string;
  regionId?: string;
}

export interface UpdateChurchMemberInput {
  name?: string;
  email?: string;
  phone?: string;
  dni?: string;
  conversionDate?: string;
  baptismDate?: string;
  isTreasurer?: boolean;
  birthdate?: string;
  status?: ChurchMemberStatus | string;
}

export interface UpdateChurchMemberResponse {
  message?: string;
}

export interface MemberRegistrationLinkResponse {
  churchId: string;
  churchName: string;
  token: string;
  registrationPath: string;
}

export interface ChurchMemberListResponse {
  count: number;
  nextPag: number | null;
  results: ChurchMember[];
}

export interface ChurchMemberAllResponse {
  items: ChurchMember[];
  totalCount: number;
  isComplete: boolean;
}

function toText(value: unknown): string {
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number') return String(value);
  return '';
}

function formatAddressField(rawAddress: unknown): string {
  if (!rawAddress) return '';
  if (typeof rawAddress === 'string') return rawAddress.trim();
  if (typeof rawAddress === 'object') {
    const addr = rawAddress as Record<string, unknown>;
    const parts = [
      addr.street,
      addr.number,
      addr.complement,
      addr.neighborhood,
      addr.city,
      addr.state,
      addr.zipCode,
    ]
      .filter((v) => typeof v === 'string' && v.trim().length > 0)
      .map((v) => String(v).trim());
    return parts.join(', ');
  }
  return '';
}

function normalizeMemberItem(raw: any, index: number): ChurchMember | null {
  if (!raw || typeof raw !== 'object') return null;

  const id = String(
    raw.memberId ||
      raw.id ||
      raw._id ||
      raw.userId ||
      raw.email ||
      `member-${index}`
  );
  const name = String(
    raw.name ||
      raw.fullName ||
      [raw.firstName, raw.lastName].filter(Boolean).join(' ') ||
      ''
  ).trim();

  if (!name) return null;

  const dni = String(
    raw.dni || raw.cpf || raw.cnpj || raw.document || raw.debtorDNI || ''
  ).trim();
  const phone = String(raw.phone || raw.telephone || raw.cellphone || '').trim();
  const email = String(raw.email || '').trim();
  const address = formatAddressField(raw.address);

  const rawStatus = String(raw.status || '').trim().toUpperCase();
  const status =
    rawStatus === 'ACTIVE'
      ? 'APPROVED'
      : rawStatus === 'PENDING'
      ? 'PENDING_REVIEW'
      : rawStatus;
  const isTreasurer = Boolean(
    raw.isTreasurer ?? raw.treasurer ?? raw.treasuryMember ?? false
  );

  const birthdate = toText(raw.birthdate || raw.birthDate) || undefined;
  const conversionDate =
    toText(raw.conversionDate || raw.memberSince || raw.joinedAt) || undefined;
  const baptismDate = toText(raw.baptismDate) || undefined;
  const photoUrl = toAbsolutePhotoUrl(
    raw.profilePhotoUrl ||
      raw.photo ||
      raw.photoUrl ||
      raw.avatarUrl ||
      raw.profilePhoto
  );
  const createdAt = toText(raw.createdAt) || undefined;

  return {
    memberId: id,
    name,
    dni,
    phone,
    email,
    address,
    status,
    isTreasurer,
    birthdate,
    conversionDate,
    baptismDate,
    photoUrl,
    createdAt,
  };
}

/**
 * Member list endpoints may expose the internal storage path instead of a
 * signed URL. Only absolute URLs can be rendered by the browser; paths are
 * ignored so the card falls back to initials instead of a broken image.
 */
function toAbsolutePhotoUrl(value: unknown): string | undefined {
  const text = toText(value);
  if (!text) return undefined;
  return /^https?:\/\//i.test(text) || text.startsWith('data:')
    ? text
    : undefined;
}

function normalizeAddressDetails(
  rawAddress: unknown
): ChurchMemberAddressDetails | undefined {
  if (!rawAddress || typeof rawAddress !== 'object') return undefined;

  const address = rawAddress as Record<string, unknown>;
  const details: ChurchMemberAddressDetails = {
    street: toText(address.street),
    number: toText(address.number),
    complement: toText(address.complement),
    district: toText(address.district ?? address.neighborhood),
    city: toText(address.city),
    state: toText(address.state),
    zipCode: toText(address.zipCode),
  };

  return Object.values(details).some((value) => value.length > 0)
    ? details
    : undefined;
}

function normalizeLgpdConsent(
  rawConsent: unknown
): ChurchMemberLgpdConsent | undefined {
  if (!rawConsent || typeof rawConsent !== 'object') return undefined;

  const consent = rawConsent as Record<string, unknown>;

  return {
    accepted: Boolean(consent.accepted),
    acceptedAt: toText(consent.acceptedAt) || undefined,
    source: toText(consent.source) || undefined,
  };
}

function normalizeMemberDetail(raw: any): ChurchMemberDetail {
  const base = normalizeMemberItem(raw, 0);

  return {
    ...(base ?? {
      memberId: toText(raw?.memberId || raw?.id),
      name: toText(raw?.name || raw?.fullName),
      dni: '',
      phone: '',
      email: '',
      address: '',
      status: '',
      isTreasurer: false,
    }),
    gender: toText(raw?.gender) || undefined,
    addressDetails: normalizeAddressDetails(raw?.address),
    lgpdConsent: normalizeLgpdConsent(raw?.lgpdConsent),
    isMinister: Boolean(raw?.isMinister ?? false),
  };
}

function normalizeMemberList(raw: any): ChurchMember[] {
  const rawList = Array.isArray(raw)
    ? raw
    : Array.isArray(raw?.results)
    ? raw.results
    : Array.isArray(raw?.members)
    ? raw.members
    : [];

  return rawList
    .map((item: any, idx: number) => normalizeMemberItem(item, idx))
    .filter((m: ChurchMember | null): m is ChurchMember => Boolean(m));
}

function toApiDate(value?: string): string | undefined {
  return formatToApiDate(value);
}

async function fetchMemberPage(
  endpoint: string,
  params: ChurchMemberListParams
): Promise<ChurchMemberListResponse> {
  const page = params.page && params.page > 0 ? Math.floor(params.page) : 1;
  const perPage =
    params.perPage && params.perPage > 0 ? Math.floor(params.perPage) : 10;

  const searchParams = new URLSearchParams({
    page: String(page),
    perPage: String(perPage),
  });

  if (params.churchId) searchParams.set('churchId', params.churchId);
  if (params.regionId) searchParams.set('regionId', params.regionId);

  const raw = await gloriaApiFetch<any>(
    `${endpoint}?${searchParams.toString()}`
  );

  const results = normalizeMemberList(raw);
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
}

async function fetchAllMemberPages(
  fetchPage: (
    params: ChurchMemberListParams
  ) => Promise<ChurchMemberListResponse>,
  params: Pick<ChurchMemberListParams, 'churchId' | 'regionId'> = {}
): Promise<ChurchMemberAllResponse> {
  const MAX_PAGES = 20;
  const accumulated: ChurchMember[] = [];
  let currentPage = 1;
  let totalCount = 0;
  let hasMore = true;

  while (hasMore && currentPage <= MAX_PAGES) {
    const res = await fetchPage({
      ...params,
      page: currentPage,
      perPage: 100,
    });

    if (currentPage === 1) totalCount = res.count;

    accumulated.push(...res.results);

    const nextPage = res.nextPag;
    if (
      nextPage !== null &&
      nextPage > currentPage &&
      res.results.length > 0 &&
      accumulated.length < totalCount
    ) {
      currentPage = nextPage;
    } else {
      hasMore = false;
    }
  }

  return {
    items: accumulated,
    totalCount: totalCount || accumulated.length,
    isComplete: accumulated.length >= totalCount,
  };
}

/**
 * Builds the public registration URL from the API response. The API returns a
 * relative `registrationPath` (e.g. "/member-registration/mreg_...") which is
 * resolved against the current app origin so the pastor can share it.
 */
export function buildMemberRegistrationUrl(
  response: Pick<MemberRegistrationLinkResponse, 'registrationPath' | 'token'>
): string {
  const path =
    response.registrationPath?.trim() ||
    (response.token
      ? `/member-registration/${encodeURIComponent(response.token)}`
      : '');

  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;

  const origin = getGloriaPublicAppUrl();

  return `${origin.replace(/\/+$/, '')}${
    path.startsWith('/') ? path : `/${path}`
  }`;
}

export const MemberApiService = {
  /**
   * Lists members for the authenticated church using the paginated endpoint.
   * GET /api/v1/church/member/list?page=1&perPage=10&churchId=...
   */
  async list(
    params: ChurchMemberListParams = {}
  ): Promise<ChurchMemberListResponse> {
    return fetchMemberPage('/api/v1/church/member/list', params);
  },

  /**
   * Lists members awaiting review from self-registration.
   * GET /api/v1/church/member/pending-review?page=1&perPage=10&churchId=...
   */
  async listPendingReview(
    params: ChurchMemberListParams = {}
  ): Promise<ChurchMemberListResponse> {
    return fetchMemberPage('/api/v1/church/member/pending-review', params);
  },

  /**
   * Fetches every member page from /list. Used only when a text/status filter
   * is active so search reflects the whole directory instead of a single page.
   * Caps at 20 pages (2,000 members) to prevent unbounded requests.
   */
  async listAllPages(
    params: Pick<ChurchMemberListParams, 'churchId' | 'regionId'> = {}
  ): Promise<ChurchMemberAllResponse> {
    return fetchAllMemberPages((pageParams) => this.list(pageParams), params);
  },

  /**
   * Fetches every pending-review page for filter-accurate search.
   * Caps at 20 pages (2,000 registrations) to prevent unbounded requests.
   */
  async listAllPendingPages(
    params: Pick<ChurchMemberListParams, 'churchId' | 'regionId'> = {}
  ): Promise<ChurchMemberAllResponse> {
    return fetchAllMemberPages(
      (pageParams) => this.listPendingReview(pageParams),
      params
    );
  },

  /**
   * Fetches a pending-review member with the complete profile. The API signs
   * the profile photo on this endpoint, so it is renderable by the browser.
   * GET /api/v1/church/member/pending-review/{memberId}
   */
  async getPendingReviewMember(
    memberId: string
  ): Promise<ChurchMemberDetail> {
    const raw = await gloriaApiFetch<any>(
      `/api/v1/church/member/pending-review/${encodeURIComponent(memberId)}`
    );

    return normalizeMemberDetail(raw);
  },

  /**
   * Approves a member awaiting review.
   * PATCH /api/v1/church/member/{memberId}/approve
   */
  async approve(memberId: string): Promise<UpdateChurchMemberResponse> {
    return gloriaApiFetch<UpdateChurchMemberResponse>(
      `/api/v1/church/member/${encodeURIComponent(memberId)}/approve`,
      { method: 'PATCH' }
    );
  },

  /**
   * Rejects and deletes a member awaiting review.
   * DELETE /api/v1/church/member/{memberId}/reject
   */
  async reject(memberId: string): Promise<UpdateChurchMemberResponse> {
    return gloriaApiFetch<UpdateChurchMemberResponse>(
      `/api/v1/church/member/${encodeURIComponent(memberId)}/reject`,
      { method: 'DELETE' }
    );
  },

  /**
   * Updates a member's profile data.
   * PUT /api/v1/church/member/{memberId}
   */
  async update(
    memberId: string,
    input: UpdateChurchMemberInput
  ): Promise<UpdateChurchMemberResponse> {
    const payload: Record<string, unknown> = { memberId };

    if (input.name !== undefined) payload.name = input.name.trim();
    if (input.email !== undefined) payload.email = input.email.trim();
    if (input.phone !== undefined) payload.phone = input.phone.trim();
    if (input.dni !== undefined) payload.dni = input.dni.trim();
    if (input.isTreasurer !== undefined) payload.isTreasurer = input.isTreasurer;
    if (input.status) payload.status = input.status;

    const conversionDate = toApiDate(input.conversionDate);
    if (conversionDate) payload.conversionDate = conversionDate;

    const baptismDate = toApiDate(input.baptismDate);
    if (baptismDate) payload.baptismDate = baptismDate;

    const birthdate = toApiDate(input.birthdate);
    if (birthdate) payload.birthdate = birthdate;

    return gloriaApiFetch<UpdateChurchMemberResponse>(
      `/api/v1/church/member/${encodeURIComponent(memberId)}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      }
    );
  },

  /**
   * Generates (or retrieves) the public member registration link for the
   * authenticated church.
   * GET /api/v1/church/member/registration-link
   */
  async getRegistrationLink(): Promise<MemberRegistrationLinkResponse> {
    const raw = await gloriaApiFetch<any>(
      '/api/v1/church/member/registration-link'
    );

    return {
      churchId: toText(raw?.churchId),
      churchName: toText(raw?.churchName),
      token: toText(raw?.token),
      registrationPath: toText(raw?.registrationPath),
    };
  },

  /**
   * Lists all members for the authenticated church (select catalogs).
   * GET /api/v1/church/member/all
   */
  async listAll(): Promise<ChurchMember[]> {
    const raw = await gloriaApiFetch<any>('/api/v1/church/member/all');
    return normalizeMemberList(raw);
  },
};
