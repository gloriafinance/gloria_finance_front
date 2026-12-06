/**
 * Meta WhatsApp embedded signup OAuth helpers.
 *
 * Values mirror the Flutter client
 * `gloria_finance_front/lib/features/erp/settings/church/pages/church_profile_screen.dart`.
 */
export const WHATSAPP_CALLBACK_PATH = '/integrations/whatsapp/callback';

const META_APP_ID = '25820028151023925';
const META_CONFIG_ID = '2065801614266200';
const META_OAUTH_VERSION = 'v18.0';
const META_OAUTH_SCOPES =
  'whatsapp_business_management,whatsapp_business_messaging';

export function getWhatsappRedirectUri(): string {
  return `${window.location.origin}${WHATSAPP_CALLBACK_PATH}`;
}

export function buildWhatsappConnectUrl(): string {
  const params = new URLSearchParams({
    client_id: META_APP_ID,
    redirect_uri: getWhatsappRedirectUri(),
    response_type: 'code',
    scope: META_OAUTH_SCOPES,
    extras: JSON.stringify({ setup: { config_id: META_CONFIG_ID } }),
  });

  return `https://www.facebook.com/${META_OAUTH_VERSION}/dialog/oauth?${params.toString()}`;
}

export function startWhatsappConnection(): void {
  window.location.assign(buildWhatsappConnectUrl());
}
