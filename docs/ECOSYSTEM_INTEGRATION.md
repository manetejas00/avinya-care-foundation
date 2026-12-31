# Avinya Healthcare Ecosystem Integration (v1)

Avinya Care Foundation (this repository) and Avinya Diagnostics remain **separate applications, repositories, servers, databases, auth systems, branding and financial records**. Integration happens only through versioned server-to-server HTTP APIs.

## Architecture

```
Browser (NGO frontend)
   │  GET /api/v1/integration/tests|packages   (public, read-only proxy)
   ▼
NGO server (server.mjs / api/integration/index.php)
   │  GET /api/v1/integration/tests|packages   (X-Integration-Key, HTTPS, server-side only)
   ▼
Diagnostics backend (Avinya Diagnostics, separate DB)
```

## NGO integration endpoints (proxy, public read-only)

- `GET /api/v1/integration/tests` — sanitized public tests from Diagnostics
- `GET /api/v1/integration/packages` — sanitized public packages from Diagnostics

Response: `{ status, source, available, stale, updatedAt, items }`. When Diagnostics is unreachable: no cache → `available:false, items:[]` with a safe fallback UI (no stale prices shown); existing cache → `stale:true` with cache-warning copy. Request timeout 6s, server-side cache 5 minutes (in-memory in Node; no secrets exposed). No patient data is fetched or logged.

## Diagnostics endpoints consumed

- `GET {DIAGNOSTICS_API_BASE_URL}/api/v1/integration/health`
- `GET .../tests`
- `GET .../packages`

Header `X-Integration-Key` is required. Only whitelisted public fields are returned: id, name, category, description, list price, sample type, turnaround hours, home-collection flag (tests); id, name, slug, description, price, test count, turnaround, home-collection flag (packages). Internal margins/B2B prices, patients, bookings, payments, reports are never exposed.

## Environment variables (server only)

```
DIAGNOSTICS_API_BASE_URL=https://diagnostics.avinyacarefoundation.org
DIAGNOSTICS_INTEGRATION_KEY=<same secret as INTEGRATION_API_KEY on Diagnostics>
```

Never put these in `NEXT_PUBLIC_*` or frontend bundles. Diagnostics requires `INTEGRATION_API_KEY`.

## Data ownership

| Data | Authoritative platform |
|---|---|
| NGO membership, donations, donor records, campaigns, assistance eligibility, camps | Avinya Care Foundation |
| Diagnostics tests, packages, prices, bookings, payments, reports | Avinya Diagnostics |

## Financial separation

Diagnostic bookings/payments belong to Avinya Diagnostics and are never treated as charitable donations. Donations/crowdfunding belong to Avinya Care Foundation. No automatic transfer between organisations.

## Failure handling

- Diagnostics API down/timeout → NGO pages stay functional; catalogue shows unavailable state + direct Diagnostics links; cached copy labelled stale.
- No cross-database connections; all communication server-side HTTPS with bounded payloads.
- API keys validated with constant-time comparison on Diagnostics; rate limited; no sensitive payload in logs.

## Remaining blockers (requires approval before implementation)

- Referral creation, subsidy validation/redemption, booking-status updates and integration dashboards need: approved subsidy/finance policy, additive DB migrations + audit/idempotency/replay tables on both platforms, scoped credentials per scope, signed webhook secret rotation, and admin UI access approvals. Not fabricated here.
- Live diagnostics API key must be generated and configured on both servers during deployment.
- Real payment gateway integration remains disabled pending gateway credentials/approval; donations continue via manually verified UPI.
- Donor recognition consent storage migration is still pending approval.
