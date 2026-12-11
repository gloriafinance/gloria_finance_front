/**
 * Public member registration API service.
 *
 * These endpoints are consumed by the invitation link
 * (`/member-registration/:token`) and never require a session:
 * - GET  /api/v1/public/member-registration/:token
 * - POST /api/v1/public/member-registration/:token/photo
 * - POST /api/v1/public/member-registration/:token
 */
import { gloriaApiFetch } from './dashboardApiService';

export type MemberRegistrationGender = 'MALE' | 'FEMALE' | 'NOT_INFORMED';

export interface PublicChurchInfo {
  churchId: string;
  churchName: string;
  country: string;
  /** Church default language returned by the API (e.g. "pt-BR", "es", "en"). */
  lang?: string;
}

export interface MemberRegistrationAddress {
  street: string;
  number: string;
  complement: string;
  district: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface MemberRegistrationInput {
  fullName: string;
  phone: string;
  email?: string;
  dni?: string;
  /** ISO 8601 date-time built from the birthdate field. */
  birthdate?: string;
  /** ISO 8601 date-time built from the conversion date field. */
  conversionDate?: string;
  gender?: MemberRegistrationGender;
  lgpdConsentAccepted: boolean;
  address?: MemberRegistrationAddress;
}

export interface MemberRegistrationResponse {
  message?: string;
}

interface ProfilePhotoUploadResponse {
  profilePhotoUploadReceipt?: string;
}

export type MemberRegistrationErrorKind =
  | 'token'
  | 'duplicate'
  | 'photo'
  | 'network'
  | 'generic';

const BASE_PATH = '/api/v1/public/member-registration';

function toText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function hasAddress(address?: MemberRegistrationAddress): boolean {
  if (!address) return false;
  return Object.values(address).some((value) => value.trim().length > 0);
}

function normalizeChurchInfo(raw: any): PublicChurchInfo {
  return {
    churchId: toText(raw?.churchId),
    churchName: toText(raw?.churchName),
    country: toText(raw?.country).toUpperCase(),
    lang: toText(raw?.lang) || undefined,
  };
}

/**
 * Maps an API failure to the specific situation the public page must explain.
 * Statuses come from `gloriaApiFetch`, which attaches `status` and `body`.
 */
export function resolveMemberRegistrationError(
  error: unknown
): MemberRegistrationErrorKind {
  const status = (error as { status?: number } | null)?.status;
  const code = (error as { body?: { code?: string } } | null)?.body?.code ?? '';

  if (status === 404 || code === 'TOKEN_NOT_FOUND') return 'token';
  if (status === 409 || code === 'MEMBER_ALREADY_EXISTS') return 'duplicate';
  if (status === 413 || status === 415) return 'photo';
  if (code.startsWith('PROFILE_PHOTO')) return 'photo';
  if (error instanceof TypeError) return 'network';
  return 'generic';
}

export const MemberRegistrationApiService = {
  async getChurchInfo(token: string): Promise<PublicChurchInfo> {
    const raw = await gloriaApiFetch<any>(
      `${BASE_PATH}/${encodeURIComponent(token)}`,
      { requiresAuth: false }
    );

    return normalizeChurchInfo(raw);
  },

  /**
   * Uploads the raw profile photo and returns the receipt required by the
   * registration endpoint. The backend also validates mime type and 25 MB.
   */
  async uploadProfilePhoto(token: string, photo: File): Promise<string> {
    const raw = await gloriaApiFetch<ProfilePhotoUploadResponse>(
      `${BASE_PATH}/${encodeURIComponent(token)}/photo`,
      {
        method: 'POST',
        requiresAuth: false,
        headers: { 'Content-Type': photo.type || 'image/jpeg' },
        body: photo,
      }
    );

    const receipt = toText(raw?.profilePhotoUploadReceipt);
    if (!receipt) {
      throw new Error('Missing profile photo upload receipt.');
    }

    return receipt;
  },

  async submit(
    token: string,
    input: MemberRegistrationInput,
    receipt: string
  ): Promise<MemberRegistrationResponse> {
    const payload: Record<string, unknown> = {
      fullName: input.fullName.trim(),
      phone: input.phone.trim(),
      // The API parses this field as the string "true".
      lgpdConsentAccepted: 'true',
      profilePhotoUploadReceipt: receipt,
    };

    const email = input.email?.trim();
    if (email) payload.email = email;

    const dni = input.dni?.trim();
    if (dni) payload.dni = dni;

    if (input.birthdate) payload.birthdate = input.birthdate;
    if (input.conversionDate) payload.conversionDate = input.conversionDate;
    if (input.gender) payload.gender = input.gender;

    if (hasAddress(input.address)) {
      payload.address = {
        street: input.address!.street.trim(),
        number: input.address!.number.trim(),
        complement: input.address!.complement.trim(),
        district: input.address!.district.trim(),
        city: input.address!.city.trim(),
        state: input.address!.state.trim(),
        zipCode: input.address!.zipCode.trim(),
      };
    }

    return gloriaApiFetch<MemberRegistrationResponse>(
      `${BASE_PATH}/${encodeURIComponent(token)}`,
      {
        method: 'POST',
        requiresAuth: false,
        body: JSON.stringify(payload),
      }
    );
  },

  /**
   * Photo upload must happen first: the registration endpoint rejects requests
   * without a valid `profilePhotoUploadReceipt`.
   */
  async register(
    token: string,
    input: MemberRegistrationInput,
    photo: File
  ): Promise<MemberRegistrationResponse> {
    const receipt = await this.uploadProfilePhoto(token, photo);
    return this.submit(token, input, receipt);
  },
};
