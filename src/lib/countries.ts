/** Country helpers shared by country-gated integrations. */

/** Asaas account connection is only available to Brazilian churches. */
export function isBrazilCountry(country?: string | null): boolean {
  return (country ?? '').trim().toUpperCase() === 'BR';
}
