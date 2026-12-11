import type { BrazilianBank } from '../lib/brazilianBanks';

const BRASIL_API_BANKS_URL = 'https://brasilapi.com.br/api/banks/v1';

interface BrasilApiBank {
  code?: number | string | null;
  name?: string;
  fullName?: string;
  logo_url?: string | null;
}

/**
 * Public Brazilian bank catalog (COMPE codes) from BrasilAPI/BCB.
 * https://brasilapi.com.br/api/banks/v1
 */
export async function fetchBrazilianBanks(): Promise<BrazilianBank[]> {
  const response = await fetch(BRASIL_API_BANKS_URL, {
    headers: { accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`BRASIL_API_BANKS_${response.status}`);
  }

  const payload: unknown = await response.json();
  if (!Array.isArray(payload)) {
    throw new Error('BRASIL_API_BANKS_INVALID_RESPONSE');
  }

  const byCode = new Map<string, BrazilianBank>();

  for (const candidate of payload as BrasilApiBank[]) {
    const numericCode = Number(candidate.code);
    if (!Number.isFinite(numericCode) || numericCode <= 0) continue;

    const code = String(numericCode).padStart(3, '0');
    const name = (candidate.fullName || candidate.name || '').trim();
    if (!name || byCode.has(code)) continue;

    byCode.set(code, {
      code,
      name,
      logoUrl: candidate.logo_url || undefined,
    });
  }

  return [...byCode.values()].sort(
    (left, right) => Number(left.code) - Number(right.code)
  );
}
