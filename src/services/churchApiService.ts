/**
 * Church API Service
 * Docs: https://api.gloriafinance.com.br/docs#tag/church/GET/api/v1/church/{churchId}
 */
import { gloriaApiFetch } from './dashboardApiService';

export interface ChurchDoctrinalBase {
  title?: string;
  scripture?: string;
}

export interface ChurchMemberRegistrationInfo {
  token?: string;
  createdAt?: string;
}

export interface ChurchProfile {
  id?: string;
  churchId?: string;
  name: string;
  city?: string;
  address?: string;
  street?: string;
  number?: string;
  postalCode?: string;
  registerNumber?: string;
  email?: string;
  openingDate?: string;
  createdAt?: string;
  ministerId?: string;
  status?: 'ACTIVE' | 'INACTIVE' | 'DISABLED' | 'NO_MINISTER' | string;
  lang?: string;
  country?: string;
  timezone?: string;
  symbolFormatMoney?: string;
  logoUrl?: string;
  doctrinalBases?: ChurchDoctrinalBase[];
  notificationTime?: string;
  memberRegistration?: ChurchMemberRegistrationInfo | null;
  asaasConnect?: boolean;
  isWhatsappConnected?: boolean;
}

export const ChurchApiService = {
  /**
   * GET /api/v1/church/{churchId}
   */
  getById(churchId: string): Promise<ChurchProfile> {
    return gloriaApiFetch<ChurchProfile>(
      `/api/v1/church/${encodeURIComponent(churchId)}`
    );
  },
};
