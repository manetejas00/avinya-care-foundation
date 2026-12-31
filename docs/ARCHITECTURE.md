# Architecture guide

AvinyaCareFoundation is a **Next.js App Router static export** frontend with two compatible backend entry points:

- `app/` — Next.js routes (public pages, diagnostic test details, `sitemap.ts`, `robots.ts`, `not-found`).
- `components/ui/` — shadcn-style primitives built on Radix UI; `components/site/` — layout, sections, modals and feature clients.
- `content/` — verified brand facts, page copy, and generated build artefacts (`catalogue.snapshot.json`, `image-manifest.json`).
- `lib/` — shared browser-safe logic: `http.ts` (fetch + fallbacks), `api.ts` (endpoint loaders), `validation.ts` (form/booking rules), `gallery.ts`, `donations.ts`, `diagnostics.ts`, `news.ts`, `seo.ts`, `analytics.ts`.
- `api/` — PHP endpoints used on Hostinger shared hosting. `api/db.php` centralizes its database connection.
- `server.mjs` — Node.js API adapter used for local development (same routes and response shapes as PHP). It delegates email and healthcare persistence to `services/`.
- `services/email/`, `services/ai/`, `services/healthcare/`, `services/http/`, `services/submissions/`, `services/registrations/` — backend domain boundaries. New backend rules belong there rather than in `server.mjs` route handling.
- `archive/legacy-frontend/` — archived pre-redesign static frontend (not built, not deployed).

## Rendering model

- `output: 'export'` with `trailingSlash: false`. `npm run build` emits `out/index.html`, `out/<route>.html`, `out/test/<id>.html`, `out/404.html`, `out/sitemap.xml`, `out/robots.txt`.
- `.htaccess` maps clean URLs (`/about` → `about.html`), aliases (`/doctors`, `/diagnostics` → `diagnostic-tests.html`), and diagnostic detail routes (static `test/<slug>.html` first, otherwise `test/view.html?test_id=<slug>`).
- Build-time content (tests, crowdfunding snapshot, galleries, sitemap, structured data) comes from `content/catalogue.snapshot.json`, generated from `data/seed_*.json` (with copy overrides applied) or optionally refreshed from a live API via `SNAPSHOT_API_URL`.
- Interactive data (catalogue search/filter, booking, gallery refresh, crowdfunding refresh, news, donation stats, forms) is fetched client-side from `/api/*` using `lib/api.ts` / `lib/http.ts` with PHP fallback endpoints.

## Request flow

Browser code keeps a simple flow: UI event → validation (`lib/validation.ts`) → API call → render success or a user-safe error. PHP and Node endpoints preserve their existing response shapes because both modes are in use.

Donation totals are server-derived. The browser never calculates totals; `lib/donations.ts` loads `/api/donations/stats` + `/api/donations/recent` and hides totals when the server marks them unpublished. A successful donation interaction emits the `avinya:donation_success` / `avinya:donation_submitted` window events that trigger a refresh.

Forms post to `POST /api/submit-form` with `form_type` values: `donation`, `contact`, `support`, `volunteer`, `partnership`, `newsletter`, `feedback`, `guide`, `coming_soon_feedback`. Diagnostic booking requests post to `POST /api/diagnostic-booking.php` (same path as the legacy form) and are validated client-side with server-parity rules.

## Change boundaries

- Page-specific presentation stays in `components/site/`; reusable helpers in `lib/`; content in `content/`.
- Treat `server.mjs` and the PHP endpoints as public API adapters: validate input, authorize, call a domain service, and return a safe response.
- Never add secrets, credentials, tokens, or production contact data to source files or logs. Use environment variables for runtime configuration.
- Never serve patient, credential, storage or cache material over HTTP (`.htaccess` blocks these paths).

## Verification

Run `npm test` before committing. The preflight check verifies required project files, JavaScript syntax for Node modules/scripts, PHP syntax when PHP is installed, and guards against localhost URLs in deployable frontend sources. `npm run build` compiles and type-checks the Next.js static export.
