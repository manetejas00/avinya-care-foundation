# Ecosystem Integration Report (Stage 0–3 slice)

Date: 2027-01-01

## Cross-site status

| Link / contract | Status | Evidence |
|---|---|---|
| Foundation → Diagnostics catalogue (public fallback) | Passed | `/api/v1/integration/tests` on Foundation returns `available:true` with live tests via safe public-catalogue fallback |
| Foundation → Diagnostics keyed v1 API | Blocked | Diagnostics live `/api/v1/integration/*` → 404 until production deploy with secrets |
| Diagnostics → Foundation links (NGO support, camps, donate) | Passed (source) | `NgoSupportPage.jsx` + brand links shipped in source; live verification pending deploy |
| Foundation camps API (`/api/camps`) | Passed | Live 200 with published camp JSON |
| Health Connect public removal | Passed | Menu/copy removed; services renamed; verified in prior live checks |
| Admin routing (Foundation `/admin`) | Passed (unauthenticated) | `/admin` and `/admin/login` serve admin HTML; session guard behavior unchanged |
| Payments separation | Passed (existing tests) | Separate Foundation manual-UPI verification and Diagnostics payment paths; no gateway added; no live transactions performed |

## Git status

- Foundation: branch `feature/production-qa-healthcare-enhancement` at `b7153d7`; `main` published at `8b6ebcb`.
- Diagnostics: branch `feature/production-qa-healthcare-enhancement` at `53f1a90`; `main` at `3153388` (homepage remake). Production deploy blocked on `PROD_SSH_*` / `PROD_PATH` secrets.

## Exact blockers / next actions

1. Configure Diagnostics GitHub secrets: `PROD_SSH_PRIVATE_KEY`, `PROD_SSH_HOST`, `PROD_SSH_PORT`, `PROD_SSH_USER`, `PROD_PATH` (must contain `diagnostics`), then run the manual production workflow with confirmation `DEPLOY_PROD_DIAGNOSTICS`.
2. Configure shared integration key envs on both servers (`INTEGRATION_API_KEY` on Diagnostics; `DIAGNOSTICS_INTEGRATION_KEY`/`DIAGNOSTICS_API_BASE_URL` on Foundation) to enable the keyed path; verify `/api/v1/integration/tests|packages|health`.
3. Provide authorized staging/admin test sessions for write-path E2E (forms, CRUD, payments sandbox).
4. Provide Google service-account credentials if Forms→Sheets sync is required.
5. Review Foundation FAQ medical/financial wording (drafted from existing approved copy) before strengthening claims.

## Statuses used

Passed / Failed / Fixed and Retested / Blocked / Not Executed — no unexecuted test is marked passed.
