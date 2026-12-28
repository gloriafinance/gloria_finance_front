# Availability accounts: canonical movement date

Companion change to backend PR [gloria_finance_api#195](https://github.com/gloriafinance/gloria_finance_api/pull/195). The accounts API keeps the existing array and other fields; the single canonical movement date field is now `lastUpdate: string | null` (UTC ISO representation of a valid JS Date, or null when no timestamp was recorded). `AccountsTab` uses only lastUpdate. Do not fall back to lastMove, createdAt, the current date, or the balance.

The existing cards retain their design, localized last-movement label and medium date format; UTC is explicit so the date is not shifted by the browser timezone. Exact ISO roundtrip rejects noncanonical input, impossible calendar dates and non-string values rather than displaying a normalized/invented date. Null/invalid/absent data displays the existing absence marker `—` with the label. No new fetch, effect, theme, component library or fallback alias. The card does not imply that lastUpdate is a chronological maximum; it is the recorded date of the movement last applied to the balance.

## Coordinated release gate

- `.github/workflows/deploy.yml` runs on **push to main** (and workflow_dispatch), builds with the production configuration and executes Firebase production Hosting deploy.
- `.github/workflows/deploy-dev.yml` runs on **push to dev or pull_request targeting main**, executes Firebase Hosting preview channel deploy with production token and configured/default production API. Even opening a draft PR can trigger it. Do not open a PR, push dev/main, or run a manual workflow without explicit release/preview authorization. A draft PR is not permission to merge. Do not edit deployment workflows as part of this change.
- Backend main also triggers production migration and deployment. Backend migration verifies/normalizes canonical data and retains the existing legacy lastMove field in storage for recovery; this field is not exposed by the canonical API and must not be used by the frontend. The coordinated release requires backup, elimination of legacy writers, completed migration/postcondition, backend availability and web rollout in an approved operational window. No temporary API alias. Do not merge either branch independently before that gate. Flutter does not consume the timestamp.

## Validation

```bash
bun install --frozen-lockfile
TZ=America/Caracas node --import tsx --test test/availabilityAccountLastUpdate.test.tsx
npx tsc --noEmit
npm run lint
npm run build
```

Tests use only synthetic data and actual AccountsTab server-side rendering; no live API, token, Firebase, or user data.
