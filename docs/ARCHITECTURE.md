# Architecture guide

Avinya Care Foundation is a **Next.js App Router static export** frontend with two compatible backend entry points and a built-in protected admin panel. There are no standalone legacy HTML source pages; the public-facing frontend is maintained entirely in Next.js, React, TypeScript and Tailwind CSS.

## Frontend boundaries

- `app/layout.tsx` — root layout: fonts, global CSS, base JSON-LD, providers.
- `app/(site)/layout.tsx` — public site chrome (skip link, `Navbar`, `Footer`, `MobileActionBar`, `SocialDock`). Primary navigation is defined in `content/brand.ts` (`NAV_LINKS` / `MOBILE_NAV_LINKS`): Home, Our Mission, RAC Project, Our Health Camps, About Us, Members, Gallery, Diagnostics, Donate, plus a WhatsApp CTA. Contact details remain in the footer.
- `app/(site)/` — public pages: home, mission, rac-project, camps, camps/view, camps/[id], about, members, services, diagnostic-services, gallery, donate, crowdfunding, assistance, get-involved, news, stories, events, transparency, faqs, contact, privacy, terms, coming-soon. Route groups do not change URLs.
- `app/admin/` — protected admin panel with its own layout/shell (no public navbar/footer): login, overview, camps, submissions, gallery, users, settings, logs. `noindex` metadata; excluded from the sitemap and disallowed in robots.txt.
- `app/not-found.tsx` — custom 404 rendered with the public chrome.
- `components/ui/` — shadcn-style primitives (Radix dialog/accordion, button, fields, badge).
- `components/site/` — public layout, light-theme sections, donation modals, diagnostics integration catalogue, camps, gallery, FAQs, crowdfunding, news, members directory, WhatsApp CTA.
- `components/admin/` — `AdminProvider` (auth context), `AdminShell`, shared admin UI, `useAdminData` hook.
- `content/` — verified brand facts, page copy, `catalogue.snapshot.json`, `image-manifest.json`.
- `lib/` — shared browser-safe logic: `whatsapp.ts` (centralised encoded WhatsApp links), `http.ts`, `api.ts`, `admin.ts`, `validation.ts`, `gallery.ts`, `donations.ts`, `seo.ts`, `format.ts`, `camps.ts`, `integration.ts`.

## Enquiry and form policy

All public enquiries go directly to WhatsApp via `lib/whatsapp.ts` (`https://wa.me/917447441116` with encoded, non-sensitive, service-specific messages). No enquiry, contact, volunteer, camp-registration, consultation or login form is shown to the public.

Permitted public forms only:
1. Donation form on `/donate`.
2. Free membership registration through the owner-gated official Google Form (with a WhatsApp fallback while its URL is unconfirmed).

Camp registration and retired `/health-camp` / `/preregistration` URLs redirect to `/camps` and use WhatsApp enquiries, not a camp Google Form. Protected admin camp management and private registrations remain unchanged.

## Backend boundaries

- `api/` — PHP endpoints used on Hostinger shared hosting. `api/db.php` centralizes its database connection.
- `server.mjs` — Node.js API adapter used for local development (same routes and response shapes as PHP). It delegates email, donations, gallery, camps and healthcare persistence to `services/`. No legacy SSI partials are read; static files that do not exist return a graceful 404.
- `services/email/`, `services/ai/`, `services/healthcare/`, `services/http/`, `services/submissions/`, `services/registrations/` — backend domain boundaries. New backend rules belong there rather than in `server.mjs` route handling.

## Rendering model

- `output: 'export'` with `trailingSlash: false`. `npm run build` emits `out/index.html`, `out/<route>.html`, `out/admin/*.html`, `out/404.html`, `out/sitemap.xml`, `out/robots.txt`.
- `.htaccess` maps clean URLs (`/about` → `about.html`, `/admin/login` → `admin/login.html`), redirects retired diagnostic and old camp URLs, serves Next.js client segment prefetch payloads, and blocks direct access to source, data, storage and credential files.
- Build-time content (crowdfunding snapshot, galleries, sitemap, structured data) comes from `content/catalogue.snapshot.json`, generated from `data/seed_*.json` (with copy overrides applied) or optionally refreshed from a live API via `SNAPSHOT_API_URL`.
- Interactive data (gallery refresh, crowdfunding refresh, news, donation stats, admin panel, read-only diagnostics integration proxy) is fetched client-side from `/api/*`. Public loaders in `lib/api.ts` use PHP paths with Node adapter fallbacks; admin uses `/api/admin-auth.php` and `/api/admin-data.php`.

## Diagnostics integration

- `content/integration.ts` holds the Avinya Diagnostics site URL and relationship note; `lib/integration.ts` fetches the sanitised read-only catalogue from `/api/v1/integration/tests` and `/api/v1/integration/packages`.
- `server.mjs` and `api/integration/index.php` proxy the catalogue with an integration key and stale-cache fallback. Pricing, availability and WhatsApp enquiries are managed by Avinya Diagnostics; the foundation shows selected public information for awareness and care navigation only.

## Admin panel flow

- Auth: `AdminProvider` reads the bearer token from `avinya_admin_token` (sessionStorage or localStorage) and verifies it through `POST /api/admin-auth.php` (`action: verify`). Only 401/403 responses clear the stored token; transient failures retry before giving up. Sign-in also supports `forgot_password` and `change_password`.
- Data: `GET /api/admin-data.php?action=get_admin_data` returns `currentUser`, `analytics`, and admin datasets normalised in `lib/admin.ts` from both PHP snake_case and Node camelCase shapes.
- Actions: `POST /api/admin-data.php` with role checks enforced server-side (submissions, donation payment verification, gallery management, users, site settings). Public settings load from `GET /api/site-settings`.

## Request flow

Browser code follows: UI event → validation (`lib/validation.ts`) → API call → render success or a user-safe error. PHP and Node endpoints preserve their existing response shapes because both modes are in use.

Donation totals are server-derived. `lib/donations.ts` loads `/api/donations/stats` + `/api/donations/recent` and hides totals when the server marks them unpublished. A successful donation emits `avinya:donation_success` / `avinya:donation_submitted` window events that trigger a refresh.

## Change boundaries

- Page-specific presentation stays in `components/site/` or `components/admin/`; reusable helpers in `lib/`; content in `content/`.
- Treat `server.mjs` and the PHP endpoints as public API adapters: validate input, authorize, call a domain service, and return a safe response.
- Never add secrets, credentials, tokens, or production contact data to source files or logs. Use environment variables for runtime configuration.
- Never serve patient, credential, storage or cache material over HTTP (`.htaccess` blocks these paths).

## Verification

Run `npm test` before committing. The preflight check verifies required project files, JavaScript syntax for Node modules/scripts, PHP syntax when PHP is installed, and guards against localhost URLs in deployable frontend sources. `npm run build` compiles and type-checks the complete static export (public site + admin panel).
