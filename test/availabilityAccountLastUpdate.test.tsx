import React from 'react';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { AccountsTab } from '../src/components/settings/AccountsTab';
import { formatAccountLastUpdate } from '../src/lib/formatters';
import type { ApiAvailabilityAccount } from '../src/services/dashboardApiService';

const canonical = '2026-12-28T00:00:00.000Z';
const displayUtc = (value: string, locale: string) => new Intl.DateTimeFormat(locale, {
  dateStyle: 'medium',
  timeZone: 'UTC',
}).format(new Date(value));

describe('availability account movement date', () => {
  it('accepts only an actual canonical UTC ISO timestamp and displays its UTC day', () => {
    for (const locale of ['pt-BR', 'es-VE', 'en-US']) {
      assert.equal(formatAccountLastUpdate(canonical, locale), displayUtc(canonical, locale));
      assert.equal(formatAccountLastUpdate('2028-02-29T12:34:56.789Z', locale), displayUtc('2028-02-29T12:34:56.789Z', locale));
    }
    for (const invalid of [
      null,
      '',
      '2026-12-28',
      '2026-12-28T00:00:00Z',
      '2026-12-28T00:00:00.000+00:00',
      '2026-02-29T00:00:00.000Z',
      '2026-02-30T00:00:00.000Z',
      ' 2026-12-28T00:00:00.000Z ',
      '2026-13-01T00:00:00.000Z',
      'not-a-date',
      '0',
    ]) {
      assert.equal(formatAccountLastUpdate(invalid, 'pt-BR'), null);
    }
    for (const invalid of [undefined, 0, new Date(canonical), {}]) {
      assert.equal(Reflect.apply(formatAccountLastUpdate, null, [invalid, 'pt-BR']), null);
    }
  });

  it('renders a real account card with the canonical date, and shows absence rather than a legacy/default date', () => {
    const base: ApiAvailabilityAccount = {
      availabilityAccountId: 'synthetic-account',
      churchId: 'synthetic-church',
      accountName: 'Synthetic account',
      balance: 10.25,
      active: true,
      accountType: 'CASH',
      symbol: 'R$',
      lastUpdate: canonical,
    };
    const render = (account: ApiAvailabilityAccount) => renderToStaticMarkup(
      <AccountsTab
        accounts={[account]}
        isLoading={false}
        error={null}
        onRetry={() => {}}
        onCreateAccount={async () => undefined}
        isCreatingAccount={false}
        onCreateBank={async () => { throw new Error('Not used in render'); }}
        isCreatingBank={false}
        onUpdateAccount={async () => undefined}
        isUpdatingAccount={false}
        onDeleteAccount={async () => undefined}
        isDeletingAccount={false}
        church={{
          id: 'synthetic-church',
          name: 'Synthetic church',
          city: 'Synthetic city',
          pastorName: 'Synthetic pastor',
          currency: 'R$',
          country: 'VE',
        }}
      />
    );
    const label = 'Última movimentação: ';
    const expected = displayUtc(canonical, 'pt-BR');
    assert.ok(render(base).includes(label + expected));
    const legacyOnly = { ...base, lastUpdate: null, lastMove: canonical };
    const absent = render(legacyOnly);
    assert.ok(absent.includes(label + '—'));
    assert.ok(!absent.includes(label + expected));
    const invalid = render({ ...base, lastUpdate: '2026-02-30T00:00:00.000Z' });
    assert.ok(invalid.includes(label + '—'));
  });
});
