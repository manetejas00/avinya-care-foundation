# Responsive QA — Foundation (1 January 2027)

Branch: `fix/foundation-responsive-audit` (uncommitted; not deployed). This report supersedes any earlier claim that all screens or workflows were certified.

## Findings and fixes

- Live `/` at 320 × 568 had 326px document scroll width. The healthcare-service grid's intrinsic minimum caused the overflow. A zero-minimum-width grid column and card were added in `components/site/home/HomeSections.tsx`; local `/` now measures 320px at 320px.
- Camp and submission admin reference cells could consume excessive table width. `app/admin/camps/page.tsx` and `app/admin/submissions/page.tsx` cap the cells and truncate the listing label, retaining the complete reference in the detail dialog and title attribute. `app/admin/logs/page.tsx` wraps long log references. These table changes are **not browser-verified** because Foundation admin authentication is unavailable.
- The two sites' visual identities and existing integrations were left unchanged.

## Page-by-page matrix

`PASS` in a viewport column means only that the page loaded locally and `documentElement.scrollWidth <= clientWidth` at **320 × 568**, **768 × 1024**, or **1440 × 900**. It does not certify visual quality, accessibility or operation. Admin pages redirected to `/admin/login` after their auth check; testing their underlying contents is blocked. Dynamic camp detail used the static seeded slug shown below. `/404` was exercised with `/no-such-page`.

| Route | Page type | Mobile | Tablet | Desktop | Functional test | Status |
|---|---|---|---|---|---|---|
| `/` | public home | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/about` | public content | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/assistance` | public content | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/camps` | public listing | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/camps/[id]` | public detail (seeded slug) | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/camps/view` | public camp view | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/coming-soon` | public form page | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/contact` | public form page | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/crowdfunding` | public listing | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/diagnostic-services` | public integration | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/donate` | public payment entry | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/events` | public listing | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/gallery` | public gallery | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/get-involved` | public content | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/news` | public listing | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/privacy` | public legal | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/services` | public content | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/stories` | public content | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/terms` | public legal | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/transparency` | public legal | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/faqs` | public FAQ | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/404` | invalid public URL | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/admin/login` | admin authentication | PASS | PASS | PASS | NOT TESTED | BLOCKED |
| `/admin` | protected dashboard | BLOCKED | BLOCKED | BLOCKED | NOT TESTED | BLOCKED |
| `/admin/camps` | protected listing | BLOCKED | BLOCKED | BLOCKED | NOT TESTED | BLOCKED |
| `/admin/gallery` | protected gallery | BLOCKED | BLOCKED | BLOCKED | NOT TESTED | BLOCKED |
| `/admin/logs` | protected listing | BLOCKED | BLOCKED | BLOCKED | NOT TESTED | BLOCKED |
| `/admin/settings` | protected form | BLOCKED | BLOCKED | BLOCKED | NOT TESTED | BLOCKED |
| `/admin/submissions` | protected listing | BLOCKED | BLOCKED | BLOCKED | NOT TESTED | BLOCKED |
| `/admin/users` | protected listing | BLOCKED | BLOCKED | BLOCKED | NOT TESTED | BLOCKED |

The route inventory is `docs/qa/route-form-admin-inventory.md`; API endpoints and form-bearing components are enumerated there. `/admin` and `/admin/camps` were observed redirecting to `/admin/login` both locally and live without a session; no authenticated redirect or role check was performed.

## Additional checks and limitations

- All 11 requested widths (320, 360, 390, 430, 600, 768, 1024, 1280, 1440, 1920, 2560px) were measured for `/`, `/services`, `/camps`, `/donate`, and `/admin/login`: no page-level overflow. Other public pages were measured at three representative widths only. Landscape orientations were not separately tested.
- Live public pages were checked read-only at 320px; `/services` still measured 326px before deployment. Local fixes cannot establish a live result.
- `npm.cmd run build`: PASS. `npm.cmd test`: 64 pass, 0 fail, 3 skipped (SQLite CLI and password-reset persistence unavailable); PHP runtime unavailable for syntax checks.
- The local Next.js proxy could not connect to the PHP API at `127.0.0.1:3100` during browser checks. API-dependent news, camps, gallery, donation and integration content may have rendered fallback/empty states. These checks are **not** evidence of successful API integration.
- Screenshot pair: `foundation-live-home-320-before.png` and `foundation-local-home-320-after.png`, captured at 320 × 568. They document different deployed/local versions, **not** an approved visual regression baseline. Stored under the QA screenshot folder.
- NOT TESTED: authenticated Foundation tables and CRUD; actual form submissions, payment and Google Form sync; zero/one/many record states; visual inspection of every viewport; keyboard, screen-reader and WCAG 2.2 AA; Chromium/Edge/Firefox/WebKit comparison; Lighthouse and Core Web Vitals; API/database writes and real-device input. No Lighthouse score is claimed.
- Production readiness: **BLOCKED** pending isolated test data and Foundation admin credentials, complete browser/workflow/accessibility validation, and review of the fixes before deployment. No deployment or merge was performed.
