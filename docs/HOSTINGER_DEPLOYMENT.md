# AvinyaCareFoundation — Hostinger Deployment Guide

This guide covers deployment for Hostinger shared hosting (`avinyacarefoundation.org`).

> **Architecture:** the frontend is a Next.js **static export** (`out/`) including the `/admin` panel. Production is LiteSpeed/Apache + PHP + MySQL — **no Node.js runtime is required or used on the host**.

## 1. Hostinger SSH Configuration

Provide host credentials through environment variables only; never commit SSH addresses, usernames or keys.

- `HOSTINGER_SSH_HOST` — your Hostinger SSH hostname
- `HOSTINGER_SSH_USER` — your Hostinger SSH username
- `HOSTINGER_SSH_PORT` — your Hostinger SSH port (optional, defaults to `65002`)
- `HOSTINGER_SSH_KEY` — path to your private SSH key (add the matching public key in Hostinger hPanel → Advanced → SSH Access)

Production path: `domains/avinyacarefoundation.org/public_html`.

## 2. Release contents

`scripts/deploy-hostinger.sh <staging|test2|production>`:

1. Runs `npm run build` locally (snapshot + optimised images + Next static export → `out/`).
2. Assembles a release tree: `out/` (public pages, admin panel, `_next/`, assets, gallery media, `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt`), `api/` (PHP API), `data/` (seed JSON/copy overrides) and `.htaccess`.
3. Uploads the archive and syncs it into the target `public_html`, preserving remote `.env*`, `storage/`, `cache/`, `.git/`, `node_modules/`.
4. Runs `scripts/live-smoke.mjs` against the environment and rolls back automatically on a failed smoke check.

There is no `npm install` or `node server.mjs` step on the host. The deployed `public_html` contains the static export + `api/` + `data/` + `.htaccess`.

## 3. Automated Deployment

```bash
export HOSTINGER_SSH_HOST="your-hostinger-ssh-host"
export HOSTINGER_SSH_USER="your-ssh-username"
export HOSTINGER_SSH_KEY="/path/to/your/private/key"

# Deploy required environment from your branch
./scripts/deploy-hostinger.sh staging

# Deploy Production (from the main branch — approval required before running)
./scripts/deploy-hostinger.sh production
```

GitHub Actions: `.github/workflows/quality.yml` runs `npm test` and `npm run build`; `.github/workflows/deploy.yml` triggers `deploy-hostinger.sh` after the quality gate (manual approval required for production).

## 4. `.htaccess` behaviour

- Clean URLs: `/about` → `about.html`, `/admin` → `admin.html`, `/admin/login` → `admin/login.html` (Next static export), no trailing slashes.
- Retired diagnostic catalogue URLs: `/diagnostic-tests`, `/doctors`, `/diagnostics`, `/test/*` and `/doctor/*` 301-redirect to `/`.
- Legacy camp URLs: `/health-camp` and `/preregistration` 301-redirect to `/camps`; camp enquiries use WhatsApp, not a Google Form.
- Other legacy redirects: `/response` → 301 `/`; `/donation-guide` → 302 `/#donation-guide`.
- API rewrites: `/api/submit-form`, `/api/gallery`, `/api/crowdfunding`, `/api/v1/integration/*`, `/api/camps`, `/api/news`, `/api/donations/*`, `/api/admin-auth.php`, `/api/admin-data.php` and other PHP endpoints are served from `public_html/api/`.
- Admin panel is protected by server-side bearer-token auth and role checks; it is `noindex` and disallowed in `robots.txt`.
- Caching: hashed `/_next/static/*` is immutable; HTML/PHP no-store; other static assets 1 hour.
- Security: blocks `.env*`, `cache/`, `storage/`, `scripts/`, `docs/`, `data/*.json`, internal tooling and dot files; HTTPS/www canonical redirects preserved.
- 404s are served from `404.html` (`ErrorDocument 404 /404.html`).

## 5. Remote environment

Production secrets remain only in the remote `.env` (server-only). The deployed `api/` endpoints read the same environment variables as before; no frontend build secrets are required (analytics config is fetched at runtime from `/api/analytics-config`).

## 6. Live Verification

```bash
npm run smoke:staging
npm run smoke:production
```

The smoke suite checks the main pages, redirects, the admin login page, key assets, `/sitemap.xml`, `/robots.txt` and the public JSON APIs.

## Production safety

Do not run a production deployment without explicit approval. Never run `api/migrate.php` or seeders against a populated database as part of a frontend deploy; this deploy package does not do so. Never print or commit production credentials.
