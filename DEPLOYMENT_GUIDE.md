# AvinyaCareFoundation - Hostinger Deployment Guide

## Prerequisites

### 1. Hostinger SSH Credentials

The deployment script requires these environment variables (never commit them):

- `HOSTINGER_SSH_HOST` - your Hostinger SSH hostname
- `HOSTINGER_SSH_USER` - your Hostinger SSH username
- `HOSTINGER_SSH_PORT` - optional, defaults to `65002`
- `HOSTINGER_SSH_KEY` - path to your private SSH key

### 2. Deployment Environment

Choose the target environment supported by the deployment script:

- **staging**: `test.avinyacarefoundation.org`
- **test2**: `test2.avinyacarefoundation.org`
- **production**: `avinyacarefoundation.org`

### 3. Local Build Verification

- `npm run check` — preflight checks pass
- `npm run build` — Next.js static export completes cleanly
- `npm test` — local test suites pass

## Deployment Script

```bash
bash scripts/deploy-hostinger.sh staging
bash scripts/deploy-hostinger.sh test2
bash scripts/deploy-hostinger.sh production   # requires approval
```

### What the Script Does

1. Builds the Next.js static export with content snapshot + image optimization (`out/`).
2. Assembles a release tree: `out/` + `api/` + `data/` + `.htaccess`.
3. Uploads the archive to your Hostinger server via SSH.
4. Extracts and deploys to the target `public_html`, preserving the remote `.env`, `storage/`, `cache/`, `.git/`.
5. Runs `scripts/live-smoke.mjs` against the deployed URL.
6. On failure, automatically rolls back to the previous release.

### Required Files Check

The script validates these files exist in the release:

- `index.html` - Home page
- `404.html` - Custom 404 page
- `.htaccess` - Apache/LiteSpeed configuration
- `api/submit-form.php` - Form API
- `assets/logo.png` - Foundation logo

### Smoke Test

```bash
node scripts/live-smoke.mjs https://your-deployed-url.org
```

This checks critical pages, redirects, key assets, `/sitemap.xml`, `/robots.txt`, the admin login page and public JSON APIs.

### Rollback

On smoke test failure the script preserves the previous release as a backup, restores it and exits with code 1.

## Configuration

### Hostinger Panel Settings

- SSH access enabled
- PHP 8.1+ support
- MySQL database available
- `.htaccess` enabled for Apache/LiteSpeed routing

### Directory Structure on Hostinger

The deployment targets the `public_html` subdirectory of the relevant domain. Production is `domains/avinyacarefoundation.org/public_html`.

## Pre-Deployment Checklist

### Code Quality

- [ ] `npm run check` passes
- [ ] `npm test` passes
- [ ] `npm run build` completes without errors
- [ ] TypeScript strict mode: no errors

### Content & Data

- [ ] `content/catalogue.snapshot.json` updated
- [ ] `content/image-manifest.json` updated
- [ ] Seed data reflects current foundation activities
- [ ] No sensitive data in source control

### Security

- [ ] Remote `.env` contains only server-side configuration; secrets are never committed or printed
- [ ] Database credentials not in source control
- [ ] API keys stored securely on Hostinger

### SEO & Metadata

- [ ] Unique page titles, descriptions, canonical URLs and Open Graph images
- [ ] JSON-LD structured data valid
- [ ] Robots.txt and sitemap.xml ready

### Performance

- [ ] Images optimized (WebP/AVIF formats)
- [ ] `output: 'export'` for static generation
- [ ] Lazy loading on below-the-fold images

## Post-Deployment Verification

- [ ] All navigation links work (Home, Our Mission, RAC Project, Our Health Camps, About Us, Members, Gallery, Diagnostics, Donate, WhatsApp)
- [ ] Donation flow works without performing real financial charges
- [ ] WhatsApp enquiry links open with correctly encoded messages
- [ ] Admin authentication works with owner-provisioned accounts
- [ ] Gallery images display correctly
- [ ] Crowdfunding campaigns display
- [ ] Mobile responsiveness verified
- [ ] Browser console has no errors

## Workflow

```bash
git status
npm test
npm run build
export HOSTINGER_SSH_HOST="your-hostname"
export HOSTINGER_SSH_USER="your-ssh-username"
bash scripts/deploy-hostinger.sh staging
```

Verify smoke test results and critical user journeys after deployment. If needed, the script restores the previous release automatically.

## Important Notes

### Branch Requirements

- Staging/test2: `staging` branch
- Production: `main` branch (with explicit approval)
- The script checks `git branch --show-current` and refuses deployment from the wrong branch

### .env Preservation

- Remote `.env` is preserved during deployment
- Local `.env` is not overwritten
- If remote `.env` is missing, deployment is aborted

### What Gets Deployed

- `out/` (Next.js static export)
- `api/` (PHP endpoints)
- `data/` (seed data)
- `.htaccess` (Apache/LiteSpeed rewrites)

Not deployed: `node_modules`, `.git`, `storage/`, `cache/`.

### iOS/PWA Considerations

Ensure these are also deployed:

- `apple-icon.png` (180×180)
- `manifest.webmanifest`
- `sw.js` (service worker)
- SEO meta tags for social sharing

## Troubleshooting

**Deployment fails at "Missing release file"**
- Ensure `npm run build` completed successfully and all required files exist in `out/`.

**Smoke test fails**
- Verify the deployed URL is accessible, PHP API endpoints are functional, and the remote `.env` is configured.

**Admin login fails**
- Use owner-provisioned admin credentials only; never store or print them in documentation. Check the PHP MySQL connection on Hostinger.

**Horizontal layout on mobile**
- Check for fixed-width elements and verify responsive design rules.

**404 pages for all routes**
- Ensure `.htaccess` is properly deployed and Apache/LiteSpeed mod_rewrite is enabled.

### Getting Help

- Review `scripts/deploy-hostinger.sh` for detailed logic
- Check `scripts/live-smoke.mjs` for smoke test details
- Verify Hostinger SSH connectivity using your own credentials via `ssh -P <port> <user>@<host> "pwd"`

---
*Last verified: local build, preflight and test suites pass on the redesign branch.*
