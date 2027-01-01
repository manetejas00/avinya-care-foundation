# AvinyaCareFoundation

AvinyaCareFoundation is a healthcare-awareness and community-support website built with a **Next.js (App Router) static export frontend**, an **admin panel at `/admin`**, a **PHP API for Hostinger shared hosting**, and a compatible **Node.js API adapter for local development**.

Avinya Care Foundation is a cancer-focused NGO helping people in Vasai–Virar and Mumbai with cancer awareness, early-screening support, care navigation, patient assistance and community support. **No one should face a health crisis alone.**

## Website pages

- `/` — homepage (hero, programmes, Health Connect services, impact, health news, contact)
- `/about` — purpose, values, team profiles
- `/services` — healthcare programmes and Health Connect services
- `/camps` — Our Health Camps (upcoming & completed camps, status badges, Google Form pre-registration)
- `/diagnostic-services` — selected public diagnostic tests/packages from Avinya Diagnostics via secure server-side integration API (with fallback), plus cross-links for booking
- `/news` — external health & oncology news reading section
- `/stories` — patient & caregiver stories and how to request support
- `/contact` — contact details and enquiry form
- `/donate` — guided donation journey (cause, amount, donor details, UPI payment reference, review, confirmation with downloadable acknowledgement)
- `/crowdfunding` — project proposals, contribution calculator, FAQ
- `/gallery` — community work gallery with lightbox
- `/assistance`, `/transparency`, `/events`, `/privacy`, `/terms`, `/get-involved`
- `/coming-soon` — launch countdown and notify form
- Custom 404 page

## Admin panel (`/admin`)

The operational admin panel is part of the Next.js app (noindex, excluded from the sitemap and disallowed in robots.txt). It uses the existing admin APIs (`/api/admin-auth.php` and `/api/admin-data.php`) with bearer-token sessions and role checks enforced server-side.

- `/admin/login` — email/username + password sign-in, remember me, forgot-password request, forced password change for temporary passwords
- `/admin` — overview dashboard (verified donations, pending payment verification, form submissions, catalogue counts, recent activity)
- `/admin/camps` — health camp registrations with camp/status/attendance filters and CSV export
- `/admin/submissions` — all website form submissions with type filters, search, detail view, donation payment verification (admin) and two-step delete (admin/manager)
- `/admin/gallery` — publish toggle, reorder and delete gallery media (admin/manager)
- `/admin/users` — user directory with account deactivation (admin)
- `/admin/settings` — public organization/contact settings (admin)
- `/admin/logs` — email delivery and activity audit logs

Accounts are created through the backend workflows. Authentication tokens live in browser storage under `avinya_admin_token` (session storage by default, local storage with "Remember me").

## Technology

- **Frontend:** Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript (strict), Tailwind CSS v4, shadcn-style UI primitives (Radix UI: dialog, accordion, label, slot), Lucide icons, Motion (Framer Motion), sonner toasts. Palette: off-white surfaces, brand navy ink/top bar, orange primary actions, blue secondary accents, Inter typography (aligned with the Avinya Diagnostics UI system).
- **Static content pipeline:** `scripts/snapshot-content.mjs` builds `content/catalogue.snapshot.json` from seed data (`data/`) with safer copy overrides merged; `scripts/optimize-images.mjs` generates responsive WebP derivatives + `content/image-manifest.json`.
- **Local API:** `server.mjs` (Node) — same endpoints/response shapes as PHP. Next dev proxies `/api` to it via `scripts/dev-api.mjs` (port 3100).
- **Production API:** PHP endpoints in `api/` on Hostinger shared hosting (LiteSpeed/Apache) + MySQL + SMTP.
- **No Node runtime is required in production** — the static export in `out/` is deployed with the PHP API.

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create local environment settings from `.env.example`. Keep the resulting `.env` private and never commit it.

3. Start both local servers (two terminals):

   ```bash
   # Terminal 1 — local Node API adapter (port 3100)
   npm run dev:api

   # Terminal 2 — Next.js dev server (port 3001, proxies /api to :3100)
   npm run dev
   ```

4. Open `http://localhost:3001` (admin panel at `http://localhost:3001/admin`).

## Build & verification

```bash
npm run build      # snapshot + optimise images + Next static export → out/
npm test           # preflight checks + backend/frontend unit suites
npm run check      # preflight only
```

`npm run build` writes the deployable static site to `out/`. The deploy script assembles `out/` + `api/` + `data/` + `.htaccess` into a release tree.

## Authentication and user management

There is no public registration. Backend accounts are created only by an authorized administrator (API/admin workflows). Bootstrap values are set once via server environment and then removed.

## Environment configuration

Use [`.env.example`](.env.example) as the configuration template. Configure database, SMTP, AI, news, and WhatsApp values only in your host environment.

Never store passwords, access tokens, private keys, database credentials, or production account details in source files, test fixtures, browser storage, or documentation.

## Project structure

```text
app/             Next.js App Router: (site) public pages, admin pages, layouts, sitemap/robots, 404
components/      UI primitives (ui), public site components (site), admin components (admin)
content/         Brand facts, page copy, generated catalogue snapshot + image manifest
lib/             API/client helpers (http, api, admin), validation, normalisation, SEO, analytics, formatting
public/          Static assets (logos, images, videos, optimised WebP, gallery media, favicons, llms.txt)
api/             PHP API endpoints and database helpers (shared hosting)
data/            Seed JSON + copy overrides (also deployed for PHP API)
services/        Node domain logic, HTTP helpers, email, AI and healthcare services
config/          Node environment loading and static content types
server.mjs       Local Node.js API adapter (not deployed in production)
scripts/         Snapshot/image generation, validation, deployment and maintenance scripts
test/            Node test suites
docs/            Project documentation and setup guides
```

## Documentation

- Architecture: [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- Hostinger deployment: [`docs/HOSTINGER_DEPLOYMENT.md`](./docs/HOSTINGER_DEPLOYMENT.md)
- Design system: [`.commandcode/design/design-system.md`](./.commandcode/design/design-system.md)
- Maintainer: https://github.com/manetejas00
