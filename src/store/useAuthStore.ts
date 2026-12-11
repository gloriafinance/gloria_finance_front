import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GloriaLoginResponse, GloriaSessionChurch } from '../types/gloria';
import { resolveCurrencySymbol, parseJwtPayload } from '../lib/formatters';
import { buildApiUrl } from '../lib/apiConfig';

export interface AuthUserProfile {
  name: string;
  email: string;
  role: string;
  roleTitle: string;
  avatarInitials: string;
  userId?: string;
  memberId?: string;
}

export interface AuthState {
  // Session details from Gloria Finance API response (200)
  token: string | null;
  refreshToken: string | null;
  userId: string | null;
  memberId: string | null;
  isSuperUser: boolean;
  roles: string[];
  policies: Record<string, any>;
  churchSession: GloriaSessionChurch | null;

  // Active user profile
  currentUser: AuthUserProfile;
  isAuthenticated: boolean;

  // Key configurations derived from Gloria Finance API response 200:
  // Currency format (e.g. 'BRL', 'CLP', 'USD'), language ('pt-BR', 'es-CL'), and Asaas gateway status
  symbolFormatMoney: string;
  currencySymbol: string;
  lang: string;
  country: string;
  asaasConnect: boolean;
  isTelegramBotConnected: boolean;

  // Actions
  setSessionFromLogin: (loginData: GloriaLoginResponse) => void;
  setLanguage: (lang: string) => void;
  setAsaasConnect: (asaasConnect: boolean) => void;
  updateTokens: (token: string, refreshToken?: string) => void;
  refreshSessionToken: () => Promise<boolean>;
  logout: () => void;
}

const DEFAULT_USER: AuthUserProfile = {
  name: '',
  email: '',
  role: '',
  roleTitle: '',
  avatarInitials: '',
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      refreshToken: null,
      userId: null,
      memberId: null,
      isSuperUser: false,
      roles: [],
      policies: {},
      churchSession: null,

      currentUser: DEFAULT_USER,
      isAuthenticated: false,

      symbolFormatMoney: 'BRL',
      currencySymbol: 'R$',
      lang: 'pt-BR',
      country: 'BR',
      asaasConnect: false,
      isTelegramBotConnected: false,

      setSessionFromLogin: (loginData: GloriaLoginResponse) => {
        const initials = loginData.name
          ? loginData.name
              .split(' ')
              .filter(Boolean)
              .map((n: string) => n[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()
          : 'GF';

        const mainRole =
          loginData.roles && loginData.roles.length > 0 ? loginData.roles[0] : 'admin';
        const roleTitle = loginData.isSuperUser
          ? 'Super Administrador Global'
          : mainRole === 'admin'
          ? 'Administrador · Tesorería'
          : `Rol: ${mainRole.toUpperCase()}`;

        const jwtPayload = parseJwtPayload<any>(loginData.token);

        const rawSymbolMoney =
          loginData.church?.symbolFormatMoney ||
          (loginData as any).symbolFormatMoney ||
          jwtPayload?.symbolFormatMoney ||
          'R$';
        const currSymbol = resolveCurrencySymbol(rawSymbolMoney);

        const churchLang =
          loginData.church?.lang ||
          (loginData as any).lang ||
          jwtPayload?.lang ||
          'pt-BR';
        const churchCountry =
          loginData.church?.country ||
          (loginData as any).country ||
          jwtPayload?.country ||
          'BR';
        const isAsaasConnected =
          loginData.church?.asaasConnect ?? loginData.asaasConnect ?? false;

        const churchSession: GloriaSessionChurch | null =
          loginData.church ||
          (jwtPayload?.churchId
            ? {
                churchId: jwtPayload.churchId,
                name: (loginData as any).churchName || jwtPayload.name || 'Igreja Local',
                lang: churchLang,
                country: churchCountry,
                symbolFormatMoney: rawSymbolMoney,
                asaasConnect: isAsaasConnected,
                timezone:
                  (loginData as any).timezone || jwtPayload?.timezone || undefined,
              }
            : null);

        set({
          token: loginData.token,
          refreshToken: loginData.refreshToken,
          userId: loginData.userId || jwtPayload?.userId,
          memberId: loginData.memberId || jwtPayload?.memberId,
          isSuperUser: loginData.isSuperUser ?? jwtPayload?.isSuperUser ?? false,
          roles: loginData.roles || (jwtPayload?.roles ? [jwtPayload.roles].flat() : []),
          policies: loginData.policies || {},
          churchSession,

          currentUser: {
            name: loginData.name || jwtPayload?.name || 'Usuario',
            email: loginData.email || jwtPayload?.email || '',
            role: mainRole,
            roleTitle,
            avatarInitials: initials,
            userId: loginData.userId || jwtPayload?.userId,
            memberId: loginData.memberId || jwtPayload?.memberId,
          },
          isAuthenticated: true,

          symbolFormatMoney: rawSymbolMoney,
          currencySymbol: currSymbol,
          lang: churchLang,
          country: churchCountry,
          asaasConnect: isAsaasConnected,
          isTelegramBotConnected: Boolean(loginData.isTelegramBotConnected),
        });
      },

      setLanguage: (lang: string) => {
        set({ lang });
      },

      setAsaasConnect: (asaasConnect: boolean) => {
        set({ asaasConnect });
      },
      updateTokens: (token: string, refreshToken?: string) => {
        set((state) => ({
          token,
          refreshToken: refreshToken || state.refreshToken,
        }));
      },

      refreshSessionToken: async (): Promise<boolean> => {
        const currentRefreshToken = get().refreshToken;
        if (!currentRefreshToken) {
          console.warn('[Gloria Auth] No refresh token available in auth store');
          return false;
        }

        try {
          const resp = await fetch(buildApiUrl('/api/v1/user/refresh-token'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refreshToken: currentRefreshToken }),
          });

          if (!resp.ok) {
            console.error('[Gloria Auth] Failed to refresh token, status:', resp.status);
            return false;
          }

          const data: GloriaLoginResponse = await resp.json();
          if (data && data.token) {
            get().setSessionFromLogin(data);
            return true;
          }
          return false;
        } catch (err) {
          console.error('[Gloria Auth] Error calling refresh-token endpoint:', err);
          return false;
        }
      },

      logout: () => {
        set({
          token: null,
          refreshToken: null,
          userId: null,
          memberId: null,
          currentUser: DEFAULT_USER,
          isSuperUser: false,
          roles: [],
          policies: {},
          churchSession: null,
          isAuthenticated: false,
          asaasConnect: false,
          isTelegramBotConnected: false,
        });
      },
    }),
    {
      name: 'gloria-auth-store',
      // Persist auth and session payload securely
      partialize: (state) => ({
        token: state.token,
        refreshToken: state.refreshToken,
        userId: state.userId,
        memberId: state.memberId,
        isSuperUser: state.isSuperUser,
        roles: state.roles,
        policies: state.policies,
        churchSession: state.churchSession,
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        symbolFormatMoney: state.symbolFormatMoney,
        currencySymbol: state.currencySymbol,
        lang: state.lang,
        country: state.country,
        asaasConnect: state.asaasConnect,
        isTelegramBotConnected: state.isTelegramBotConnected,
      }),
    }
  )
);
