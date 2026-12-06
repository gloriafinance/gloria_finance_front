/**
 * Gloria Finance API Configuration.
 * Centralizes the base URL resolution reading from the GLORIA_API_BASE_URL environment variable.
 */

/**
 * Returns the configured Gloria API Base URL from Vite environment (.env).
 * Supports both GLORIA_API_BASE_URL and VITE_GLORIA_API_BASE_URL.
 * Strips any trailing slashes.
 */
export const getGloriaApiBaseUrl = (): string => {
  const envUrl =
    (import.meta.env.GLORIA_API_BASE_URL as string | undefined) ||
    (import.meta.env.VITE_GLORIA_API_BASE_URL as string | undefined) ||
    '';

  return typeof envUrl === 'string' ? envUrl.trim().replace(/\/+$/, '') : '';
};

/**
 * Returns the public application URL used for shareable links (member
 * registration, invitations, etc.). Falls back to the production web app when
 * the ERP is running on an insecure/local origin such as 0.0.0.0:3000, so the
 * generated link is always usable outside the developer machine.
 */
export const getGloriaPublicAppUrl = (): string => {
  const envUrl =
    (import.meta.env.GLORIA_PUBLIC_APP_URL as string | undefined) ||
    (import.meta.env.VITE_GLORIA_PUBLIC_APP_URL as string | undefined) ||
    '';

  const configured =
    typeof envUrl === 'string' ? envUrl.trim().replace(/\/+$/, '') : '';
  if (configured) return configured;

  if (typeof window !== 'undefined' && window.location?.protocol === 'https:') {
    return window.location.origin.replace(/\/+$/, '');
  }

  return 'https://app.gloriafinance.com.br';
};

/**
 * Builds the fully qualified URL for an API endpoint.
 *
 * Examples:
 * - If GLORIA_API_BASE_URL is "https://api.gloriafinance.com.br"
 *   buildApiUrl("/api/v1/user/login") -> "https://api.gloriafinance.com.br/api/v1/user/login"
 *
 * - If GLORIA_API_BASE_URL is empty ("")
 *   buildApiUrl("/api/v1/user/login") -> "/api/v1/user/login" (uses relative origin / proxy)
 *
 * - If GLORIA_API_BASE_URL already contains "/api/v1"
 *   buildApiUrl("/api/v1/finance/financial-record") -> avoids duplicate "/api/v1/api/v1"
 */
export const buildApiUrl = (endpoint: string): string => {
  const configuredBaseUrl = getGloriaApiBaseUrl();
  // Local APIs are reached through the application's same-origin proxy. This avoids
  // cross-origin local-network restrictions when the UI is opened at 0.0.0.0.
  let baseUrl = configuredBaseUrl;
  if (typeof window !== 'undefined' && configuredBaseUrl) {
    try {
      const apiUrl = new URL(configuredBaseUrl);
      const localHosts = ['localhost', '127.0.0.1', '0.0.0.0', '[::1]'];
      if (localHosts.includes(window.location.hostname) && localHosts.includes(apiUrl.hostname)) {
        baseUrl = '';
      }
    } catch {
      // Preserve the configured URL when it is not an absolute URL.
    }
  }
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  if (!baseUrl) {
    return normalizedEndpoint;
  }

  // Prevent duplicate /api/v1 prefix if baseUrl was configured with /api/v1
  if (baseUrl.endsWith('/api/v1') && normalizedEndpoint.startsWith('/api/v1')) {
    return `${baseUrl}${normalizedEndpoint.slice('/api/v1'.length)}`;
  }

  return `${baseUrl}${normalizedEndpoint}`;
};
