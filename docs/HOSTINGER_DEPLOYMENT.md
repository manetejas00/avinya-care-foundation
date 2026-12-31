# AvinyaCareFoundation — Hostinger Deployment Guide

This guide covers deployment for Hostinger shared hosting (`avinyacarefoundation.org` and `test.avinyacarefoundation.org`).

> **Architecture:** the frontend is a Next.js **static export** (`out/`) including the `/admin` panel. Production is LiteSpeed/Apache + PHP + MySQL — **no Node.js runtime is required or used on the host**.

## 1. Hostinger SSH Details

- **SSH IP / Host**: `82.112.239.95` (or `avinyacarefoundation.org`)
- **SSH Port**: `65002`
- **SSH Username**: `u382139760`
- **Production Path**: `domains/avinyacarefoundation.org/public_html`
- **Staging Path**: `domains/test.avinyacarefoundation.org/public_html`

## 2. Public SSH Key (Add to Hostinger hPanel)

To allow passwordless terminal deployment from your local machine, click **Add SSH key** in Hostinger hPanel (**Advanced** → **SSH Access**) and paste the key below:

```text
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIB5UYt/0QuOQuGn/dpyAwEZOBDeIpMUjXlGsHGBzaIdT manetejas00
```

## 3. Release contents

`scripts/deploy-hostinger.sh <staging|test2|production>`:

1. Runs `npm run build` locally (snapshot + optimised images + Next static export → `out/`).
2. Assembles a release tree: `out/` (public pages, admin panel, `_next/`, assets, gallery media, `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt`), `api/` (PHP API), `data/` (seed JSON/copy overrides) and `.htaccess`.
3. Uploads the archive and syncs it into the target `public_html`, preserving remote `.env*`, `storage/`, `cache/`, `.git/`, `node_modules/`.
4. Runs `scripts/live-smoke.mjs` against the environment and rolls back automatically on a failed smoke check.

There is no `npm install` or `node server.mjs` step on the host. The deployed `public_html` contains the static export + `api/` + `data/` + `.htaccess`.

## 4. Automated Deployment

```bash
export HOSTINGER_SSH_HOST="82.112.239.95"
export HOSTINGER_SSH_USER="u382139760"
export HOSTINGER_SSH_PORT="65002"

# Deploy Staging (from the staging branch)
./scripts/deploy-hostinger.sh staging

# Deploy Production (from the main branch — approval required before running)
./scripts/deploy-hostinger.sh production
```

GitHub Actions: `.github/workflows/quality.yml` runs `npm test` and `npm run build`; `.github/workflows/deploy.yml` triggers `deploy-hostinger.sh` after the quality gate (manual approval required for production).

## 5. `.htaccess` behaviour

- Clean URLs: `/about` → `about.html`, `/admin` → `admin.html`, `/admin/login` → `admin/login.html` (Next static export), no trailing slashes.
- Retired diagnostic catalogue URLs: `/diagnostic-tests`, `/doctors`, `/diagnostics` 301-redirect to `/` (individual `/test/<id>` pages remain available).
- Test details: `/test/test-<slug>` → static `test/test-<slug>.html` when exported, otherwise `test/view.html?test_id=<slug>`.
- Legacy redirects: `/response` → 301 `/`; `/health-camp`, `/preregistration` → Google Form; `/donation-guide` → `/#donation-guide`.
- API rewrites: `/api/submit-form`, `/api/gallery`, `/api/crowdfunding`, `/api/healthcare/*`, `/api/donations/*`, `/api/booking/*`, `/api/news` remain unchanged; `/api/admin-auth.php`, `/api/admin-data.php`, `/api/diagnostic-booking.php` and other PHP endpoints are served directly from `public_html/api/`.
- Admin panel is protected by the existing server-side bearer-token auth and role checks; it is `noindex` and disallowed in `robots.txt`.
- Caching: hashed `/_next/static/*` is immutable; HTML/PHP no-store; other static assets 1 hour.
- Security: blocks `.env*`, `cache/`, `storage/`, `scripts/`, `docs/`, `data/*.json`, internal tooling and dot files; HTTPS/www canonical redirects preserved.
- 404s are served from `404.html` (`ErrorDocument 404 /404.html`).

## 6. Remote environment

Production secrets remain only in the remote `.env` (server-only). The deployed `api/` endpoints read the same environment variables as before; no frontend build secrets are required (analytics config is fetched at runtime from `/api/analytics-config`).

## 7. Live Verification

```bash
npm run smoke:staging
npm run smoke:production
```

The smoke suite checks the main pages, a static test detail page, redirects, the admin login page, key assets, `/sitemap.xml`, `/robots.txt` and the public JSON APIs.

## ⚠️ Production safety

Do not run a production deployment without explicit approval. Never run `api/migrate.php` or seeders against a populated database as part of a frontend deploy; this deploy package does not do so.
