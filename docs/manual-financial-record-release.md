# Manual financial record: coordinated web/API release

The global manual-entry form now sends only the contract defined by API
[#206](https://github.com/gloriafinance/gloria_finance_api/pull/206) (integration
`8e6a84ec7490c1cb309d7601591597bf0b685df8`, not production main):

- JSON: required positive finite numeric `amount`, real UTC calendar `date`
  (`YYYY-MM-DD`), `financialConceptId`, `availabilityAccountId`. Optional
  `description`, `costCenterId` (required for OUTGO).
- Multipart: those same scalar values; `amount` is the exact decimal
  round-trip representation without exponent notation or rounding, and `file`
  is an actual attachment. No synthetic actor, tenant, voucher, status, source
  or banking operation is accepted from the client.
- Tenant and actor come from authenticated backend context. The form offers
  only owned, active API catalog entries with canonical IDs; no demo fallback.
  Currency comes from the selected account and changing symbols requires a new
  amount. The existing per-currency mask is retained; values that lose
  precision when represented as a JS number cannot be submitted. JSON numbers
  retain their existing binary-number semantics, not arbitrary decimal precision.
- A rejected request or missing token does not write to the local accounting
  store and does not invalidate queries as a successful record. Confirmed
  server success triggers query invalidation.

## Release gate

This change is a strict coordinated contract, **not** a transitional shim.
A cached old web client sends extra fields rejected by the new API (422).
A new web client calling the old API omits its old actor field and is not safe
to use. Do not deploy either version in isolation or assume a mixed-version
rolling release is safe.

1. Separately approve a security-only backend release candidate/backport and
   this exact web branch; verify the candidate contract together using a
   synthetic isolated database. Do not bundle the pending availability-account
   timestamp migration (#195) accidentally. Main API pushes run automatic
   deployment and migrations, and frontend PRs targeting main can start preview
   deployment with production API configuration.
2. Arrange an approved maintenance/write pause, backup, release identifiers,
   rollback preparation, and a coordinated web/API cutover. Verify every other
   actual consumer before reopening writes.
3. Force reload old client assets/tabs and verify the exact frontend/API
   versions. Keep old sessions from writing during the cutover. Reopen only
   after release validation. Code rollback must restore the matching versions
   together; it does not undo financial records already committed.
4. If downtime-free mixed-version compatibility is required, escalate for an
   explicit product decision rather than introducing a hidden legacy contract.

This branch does not open a pull request, publish a preview or trigger a
deployment. Development tests use synthetic records and local/stubbed HTTP
only; no production operation has been performed.

The modal rejects another submission and remains open while an API result is
pending. This is a client-side guard, not server idempotency: a lost response
does not prove that no record was committed. Verify the ledger before manually
retrying an uncertain operation.

## Local regression checks

Run `bun test`, `npx tsc --noEmit`, and `npm run build` with
`GLORIA_API_BASE_URL=http://127.0.0.1:1` and
`GLORIA_PUBLIC_APP_URL=http://127.0.0.1:1`. The optional real Chromium
regression (`test/manual-record-browser.mjs`) uses a synthetic form fixture:
in another terminal run `npx vite --host 127.0.0.1 --port 38168 --strictPort`
with those same local environment variables. Point `PLAYWRIGHT_CORE_MODULE`
at an externally installed Playwright Core module (tested 1.58.2) and
`CHROMIUM_EXECUTABLE` at a local Chromium binary, then run
`node test/manual-record-browser.mjs`. Optional `CHROMIUM_ARGS` is a JSON
array of local browser launch arguments. No browser dependencies are added to
the app. It blocks requests to any destination except loopback and tests the
real modal's currency switches and pending-submit guard.
