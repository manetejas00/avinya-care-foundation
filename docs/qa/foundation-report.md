# Avinya Care Foundation — Production QA Report (Stage 0–3 slice)

Date: 2027-01-01 · Branch: `feature/production-qa-healthcare-enhancement` · Commits: `b7153d7` (branch), `8b6ebcb` (main publish)

## Scope executed

- Stage 0 inventories: 28 app routes, 8 admin routes, 33 PHP API files, 13 form/API-calling component files (`docs/qa/route-form-admin-inventory.md`).
- Stage 1 routing/admin/catalogue retest: production smoke (`scripts/live-smoke.mjs`) passes all checks including www→apex 308, `/admin`, `/admin/login`, camps APIs, crowdfunding/news/security-health JSON.
- Stage 3 gallery: restored the lightbox dialog (prev/next, keyboard arrows, touch swipe, video support, counter, close) that a prior commit had removed; verified live in JS chunk.
- Stage 4 FAQ: new `/faqs` page (20 FAQs from verified existing site facts), category filters + search, accessible `<details>` accordions, FAQPage JSON-LD matching visible content, sitemap/footer/mobile-nav links, homepage FAQ preview. Medical/financial items worded to existing site language; owner review still recommended before strengthening any claim.
- Smoke script fix: redirect checks now compare origin+pathname (query-insensitive) — `/response` and `/doctors` verified live as 301 → `/`.

## Test results

| Area | Status | Evidence |
|---|---|---|
| Local test suite (`npm test`) | Passed | 64 pass, 0 fail, 3 skipped |
| Production build | Passed | `next build` clean in clean worktree |
| Live smoke (`npm run smoke:production`) | Passed | All checks incl. `/faqs` (200), redirects |
| Gallery lightbox | Fixed and Retested | Label found in live chunk `1a8rczuxr9umg.js` |
| Admin guard matrix (auth scenarios) | Not Executed | Requires owner-authorized test session; unauthenticated `/admin` + `/admin/login` serve correctly (200, session-check copy) |
| Form write submissions | Not Executed | Production-safe read-only only; write tests need staging |
| Payments (manual UPI) | Passed (existing tests) | `payment-flow`, `donation-service`, `donation-stats` suites pass; no gateway added |
| Camps admin CRUD live writes | Not Executed | Local suites pass; live writes need authorized admin session |
| Google Forms sync | Blocked | No service-account credentials provided; external form links verified live via `/health-camp` 302 |
| Lighthouse scores | Not Executed | No Lighthouse run performed this slice |
| Production env sync (`production.env`) | Blocked | No owner-provided production credentials in this environment; nothing printed/committed |

## Remaining blockers

1. Diagnostics production deploy secrets (`PROD_SSH_*`, `PROD_PATH`) — blocks keyed integration verification and Diagnostics live FAQ/homepage.
2. Authorized staging/test accounts for form/admin write-path E2E.
3. Google service-account credentials if Sheets sync is required.
4. Owner review of FAQ medical/financial wording before any stronger claims.
