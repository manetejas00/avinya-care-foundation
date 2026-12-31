# AvinyaCareFoundation

AvinyaCareFoundation is a healthcare-awareness and community-support website built with a **Next.js (App Router) static export frontend**, a **PHP API for Hostinger shared hosting**, and a compatible **Node.js API adapter for local development**.

Avinya Care Foundation helps people in Vasai–Virar and Mumbai with healthcare information, care navigation, diagnostic test enquiries, community support and project contribution enquiries. **No one should face a health crisis alone.**

## Website pages

- `/` — homepage (hero, programmes, Health Connect services, impact, health news, contact)
- `/about` — purpose, values, team profiles
- `/diagnostic-tests` — diagnostic tests & screening packages (also served at `/doctors`, `/diagnostics`)
- `/test/<id>` — individual diagnostic test detail pages (static export; `/test/view` fallback for ids added later)
- `/crowdfunding` — project proposals, contribution calculator, FAQ
- `/gallery` — community work gallery with lightbox
- `/assistance`, `/transparency`, `/events`, `/privacy`, `/terms`, `/get-involved`
- `/coming-soon` — launch countdown and notify form
- Custom 404 page

The previous legacy operations admin dashboard is **retired** and no longer part of the public frontend. Backend admin/API files under `api/` are unchanged.

## Technology

- **Frontend:** Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript (strict), Tailwind CSS v4, shadcn-style UI primitives (Radix UI), Lucide icons, Motion (Framer Motion), react-hook-form/zod dependencies, sonner.
- **Static content pipeline:** `scripts/snapshot-content.mjs` builds `content/catalogue.snapshot.json` from seed data (`data/`) with safer copy overrides merged; `scripts/optimize-images.mjs` generates responsive WebP derivatives + `content/image-manifest.json`.
- **Local API:** `server.mjs` (Node) — same endpoints/response shapes as PHP. Next dev proxies `/api` to it.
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
   # Terminal 1 — local Node API adapter (port 3000)
   npm run dev:api

   # Terminal 2 — Next.js dev server (port 3001, proxies /api to :3000)
   npm run dev
   ```

4. Open `http://localhost:3001`.

## Build & verification

```bash
npm run build      # snapshot + optimise images + Next static export → out/
npm test           # preflight checks + backend/frontend unit suites
npm run check      # preflight only
```

`npm run build` writes the deployable static site to `out/`. The deploy script assembles `out/` + `api/` + `data/` + `.htaccess` into a release tree.

## Authentication and user management

There is no public registration. Backend accounts are created only by an authorized administrator (API/admin workflows). Bootstrap values are set once via server environment and then removed. The public website does not expose an admin panel.

## Environment configuration

Use [`.env.example`](.env.example) as the configuration template. Configure database, SMTP, AI, news, and WhatsApp values only in your host environment.

Never store passwords, access tokens, private keys, database credentials, or production account details in source files, test fixtures, browser storage, or documentation.

## Project structure

```text
app/             Next.js App Router pages, layout, sitemap/robots
components/      UI primitives (components/ui) and site components (components/site)
content/         Brand facts, page copy, generated catalogue snapshot + image manifest
lib/             API/client helpers, validation, normalisation, SEO, analytics, formatting
public/          Static assets (logos, images, videos, optimised WebP, gallery media, admin-free favicon set)
api/             PHP API endpoints and database helpers (shared hosting)
data/            Seed JSON + copy overrides (also deployed for PHP API)
services/        Node domain logic, HTTP helpers, email, AI and healthcare services
config/          Node environment loading and static content types
server.mjs       Local Node.js API adapter (not deployed in production)
scripts/         Snapshot/image generation, validation, deployment and maintenance scripts
test/            Node test suites
archive/legacy-frontend/  Archived pre-redesign HTML/CSS/JS (reference only — NOT deployed)
docs/            Project documentation and setup guides
```

## Documentation

- Architecture: [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- Hostinger deployment: [`docs/HOSTINGER_DEPLOYMENT.md`](./docs/HOSTINGER_DEPLOYMENT.md)
- Design system: [`.commandcode/design/design-system.md`](./.commandcode/design/design-system.md)
- Maintainer: https://github.com/manetejas00
