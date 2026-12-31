# Architecture guide

AvinyaCareFoundation is a **Next.js App Router static export** frontend with two compatible backend entry points and a built-in admin panel.

## Frontend boundaries

- `app/layout.tsx` — root layout: fonts (Manrope + Newsreader), global CSS, base JSON-LD, providers.
- `app/(site)/layout.tsx` — public site chrome (skip link, Navbar, Footer, SocialDock). Public pages live under `app/(site)/`: home, about, test/[id], test/view, crowdfunding, gallery, assistance, transparency, events, privacy, terms, get-involved, coming-soon. Route groups do not change URLs.
- `app/admin/` — admin panel with its own layout/shell (no public navbar/footer): login, overview, submissions, tests, gallery, users, settings, logs. The diagnostic bookings admin module has been removed; backend booking endpoints remain for public test requests. `noindex` metadata; excluded from the sitemap and disallowed in robots.
- `app/not-found.tsx` — custom 404 rendered with the public chrome.
- `components/ui/` — shadcn-style primitives (Radix dialog/accordion, button, fields, badge).
- `components/site/` — public layout, sections, modals (single `ModalProvider` + `ModalHost`), feature clients (diagnostics, crowdfunding, gallery, news, team, coming-soon).
- `components/admin/` — `AdminProvider` (auth context with resilient verification), `AdminShell` (sidebar/topbar + mobile drawer), shared admin UI (table, search, tabs, confirm button, status pills), `useAdminData` hook.
- `content/` — verified brand facts, page copy, `catalogue.snapshot.json`, `image-manifest.json`.
- `lib/` — shared browser-safe logic: `http.ts` (fetch + fallbacks), `api.ts` (public endpoint loaders), `admin.ts` (admin auth/data client + row normalisers), `validation.ts`, `gallery.ts`, `donations.ts`, `diagnostics.ts`, `news.ts`, `seo.ts`, `analytics.ts`, `images.ts`, `guide.ts`, `format.ts`.

## Backend boundaries

- `api/` — PHP endpoints used on Hostinger shared hosting. `api/db.php` centralizes its database connection.
- `server.mjs` — Node.js API adapter used for local development (same routes and response shapes as PHP). It delegates email and healthcare persistence to `services/`.
- `services/email/`, `services/ai/`, `services/healthcare/`, `services/http/`, `services/submissions/`, `services/registrations/` — backend domain boundaries. New backend rules belong there rather than in `server.mjs` route handling.

## Rendering model

- `output: 'export'` with `trailingSlash: false`. `npm run build` emits `out/index.html`, `out/<route>.html`, `out/admin/*.html`, `out/test/<id>.html`, `out/404.html`, `out/sitemap.xml`, `out/robots.txt`.
- `.htaccess` maps clean URLs (`/about` → `about.html`, `/admin/login` → `admin/login.html`), 301s the retired diagnostic catalogue URLs (`/diagnostic-tests`, `/doctors`, `/diagnostics`) to `/`, serves diagnostic detail routes (static `test/<slug>.html` first, otherwise `test/view.html?test_id=<slug>`), and Next client segment prefetch payloads (`.../__next.<segment>.__PAGE__.txt` → nested files).
- Build-time content (tests, crowdfunding snapshot, galleries, sitemap, structured data) comes from `content/catalogue.snapshot.json`, generated from `data/seed_*.json` (with copy overrides applied) or optionally refreshed from a live API via `SNAPSHOT_API_URL`.
- Interactive data (test detail/booking, gallery refresh, crowdfunding refresh, news, donation stats, forms, admin panel) is fetched client-side from `/api/*`. Public loaders in `lib/api.ts` use PHP paths with Node adapter fallbacks; admin uses `/api/admin-auth.php` and `/api/admin-data.php`.

## Admin panel flow

- Auth: `AdminProvider` reads the bearer token from `avinya_admin_token` (sessionStorage or localStorage) and verifies it through `POST /api/admin-auth.php` (`action: verify`). Only 401/403 responses clear the stored token; transient failures (rate limits, network) retry before giving up. Sign-in also supports `forgot_password` and `change_password` (including the forced-change flow for temporary passwords).
- Data: `GET /api/admin-data.php?action=get_admin_data` returns `currentUser`, `analytics`, and `data` (`formSubmissions`, `diagnosticBookings`, `doctorBookings`, `emailLogs`, `activityLogs`, `diagnosticTestsCatalog`, `usersCatalog`, `galleriesCatalog`, `crowdfundingCatalog`). Rows are normalised from both PHP snake_case and Node camelCase shapes in `lib/admin.ts`.
- Actions: `POST /api/admin-data.php` with `action` — `delete_record` (form submissions), `update_donation_payment_status` (admin only), `save_test` / `delete_test` (admin), `toggle_gallery_published` / `reorder_galleries` / `delete_gallery`, `delete_user` (admin), `save_site_settings` (admin). Role restrictions are enforced server-side; the UI hides actions the signed-in role cannot perform. Public settings load from `GET /api/site-settings`.

## Request flow

Browser code keeps a simple flow: UI event → validation (`lib/validation.ts`) → API call → render success or a user-safe error. PHP and Node endpoints preserve their existing response shapes because both modes are in use.

Donation totals are server-derived. The browser never calculates totals; `lib/donations.ts` loads `/api/donations/stats` + `/api/donations/recent` and hides totals when the server marks them unpublished. A successful donation emits `avinya:donation_success` / `avinya:donation_submitted` window events that trigger a refresh.

Forms post to `POST /api/submit-form` with `form_type` values: `donation`, `contact`, `support`, `volunteer`, `partnership`, `newsletter`, `feedback`, `guide`, `coming_soon_feedback`. Diagnostic booking requests post to `POST /api/diagnostic-booking.php` (with `/api/healthcare/test-bookings` fallback for the local Node adapter) and are validated client-side with server-parity rules.

## Change boundaries

- Page-specific presentation stays in `components/site/` or `components/admin/`; reusable helpers in `lib/`; content in `content/`.
- Treat `server.mjs` and the PHP endpoints as public API adapters: validate input, authorize, call a domain service, and return a safe response.
- Never add secrets, credentials, tokens, or production contact data to source files or logs. Use environment variables for runtime configuration.
- Never serve patient, credential, storage or cache material over HTTP (`.htaccess` blocks these paths).

## Verification

Run `npm test` before committing. The preflight check verifies required project files, JavaScript syntax for Node modules/scripts, PHP syntax when PHP is installed, and guards against localhost URLs in deployable frontend sources. `npm run build` compiles and type-checks the complete static export (public site + admin panel).
