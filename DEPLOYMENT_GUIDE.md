# AvinyaCareFoundation - Hostinger Deployment Guide

## 📋 Prerequisites

### 1. Hostinger SSH Credentials
The deployment script requires these environment variables:
- `HOSTINGER_SSH_HOST` - Your Hostinger SSH hostname
- `HOSTINGER_SSH_USER` - Your Hostinger SSH username
- `HOSTINGER_SSH_PORT` - Optional, defaults to `65002`

### 2. Deployment Environment
Choose one of three environments:
- **staging**: `test.avinyacarefoundation.org`
- **test2**: `test2.avinyacarefoundation.org`  
- **production**: `avinyacarefoundation.org`

### 3. Local Build Verification
✅ **Build passes**: `npm run build` compiles successfully
✅ **Preflight passes**: `npm run check` verifies 20 required files and 78 JS files
✅ **All 28 routes prerendered**: Static export ready in `out/`

## 🚀 Deployment Script

### Usage
```bash
# Staging deployment
bash scripts/deploy-hostinger.sh staging

# Test2 deployment  
bash scripts/deploy-hostinger.sh test2

# Production deployment
bash scripts/deploy-hostinger.sh production
```

### What the Script Does
1. **Builds** the Next.js static export with content snapshot + image optimization
2. **Creates a tarball** of the release: `out/` + `api/` + `data/` + `.htaccess`
3. **Scps** the archive to your Hostinger server
4. **Extracts and deploys** to the target directory
5. **Runs smoke test** via `scripts/live-smoke.mjs`
6. **On failure**: Automatic rollback to previous version

### Deployment Tree Structure
The script assembles:
```
release/
  out/              # Next.js static export
  api/              # PHP API endpoints
  data/             # Seed data (diagnostic tests, galleries, etc.)
  .htaccess         # Apache rewrite rules
  .env              # Environment variables (preserved from remote)
  .release          # Deployment record file
```

### Required Files Check
The script validates these files exist in the release:
- `index.html` - Home page
- `404.html` - Custom 404 page
- `.htaccess` - Apache configuration
- `api/booking/index.php` - Booking API
- `assets/logo.png` - Foundation logo

### Smoke Test
After deployment, the script runs:
```bash
node scripts/live-smoke.mjs https://your-deployed-url.org
```
This tests critical pages and API endpoints.

### Rollback
On smoke test failure, the script automatically:
1. Preserves the previous release as a backup
2. Restores from the backup
3. Exits with error code 1

## 🔧 Configuration

### Environment Variables (before running deploy)
```bash
export HOSTINGER_SSH_HOST="your-hostname.hostinger.com"
export HOSTINGER_SSH_USER="your-ssh-username"
# Optional:
export HOSTINGER_SSH_PORT="65002"  # defaults to 65002
```

### Hostinger Panel Settings
Ensure your Hostinger panel has:
- SSH access enabled
- PHP 8.1+ support
- MySQL database available
- `.htaccess` enabled for Apache routing

### Directory Structure on Hostinger
The deployment targets `public_html` subdirectory:
- **Staging**: `domains/test.avinyacarefoundation.org/public_html`
- **Test2**: `domains/test2.avinyacarefoundation.org/public_html`
- **Production**: `domains/avinyacarefoundation.org/public_html`

## 📊 Pre-Deployment Checklist

### Code Quality
- [ ] `npm run check` passes
- [ ] `npm run build` completes without errors
- [ ] TypeScript strict mode: No errors
- [ ] No console errors expected

### Content & Data
- [ ] `content/catalogue.snapshot.json` updated
- [ ] `content/image-manifest.json` updated
- [ ] Seed data reflects current foundation activities
- [ ] No sensitive data in source control

### Security
- [ ] `.env` file contains only non-sensitive configs
- [ ] Database credentials not in source control
- [ ] API keys stored securely on Hostinger

### SEO & Metadata
- [ ] All meta tags present and correct
- [ ] JSON-LD structured data valid
- [ ] Canonical URLs properly set
- [ ] Robots.txt and sitemap.xml ready

### Performance
- [ ] Images optimized (WebP/AVIF formats)
- [ ] `output: 'export'` for static generation
- [ ] Critical CSS inlined where appropriate
- [ ] Lazy loading on below-the-fold images

## 🧪 Post-Deployment Verification

### Smoke Test Checks
The `live-smoke.mjs` script tests:
- Homepage loads successfully
- About page loads
- Diagnostic services page loads
- Gallery page loads
- Crowdfunding page loads
- Donate page loads
- Contact page loads
- Admin login flow (with credentials)
- API endpoints health check
- No console JavaScript errors
- Page titles and metadata correct

### Manual Verification
- [ ] All navigation works across pages
- [ ] Forms submit correctly (or show appropriate error messages)
- [ ] Admin authentication works with bootstrap credentials
- [ ] Gallery images display correctly
- [ ] Crowdfunding campaigns display
- [ ] Mobile responsiveness verified
- [ ] Browser console has no errors

## 📝 Deployment Workflow

### 1. Prepare
```bash
git status          # Verify branch and changes
npm run build       # Build the project
npm run check       # Run preflight checks
```

### 2. Deploy
```bash
# Set credentials
export HOSTINGER_SSH_HOST="..."
export HOSTINGER_SSH_USER="..."

# Deploy to staging
bash scripts/deploy-hostinger.sh staging

# Or deploy directly
bash scripts/deploy-hostinger.sh production
```

### 3. Verify
- Check smoke test results
- Verify pages load at the deployed URL
- Test critical user journeys
- Confirm admin access (if needed)

### 4. Rollback (if needed)
The script automatically rolls back on smoke test failure:
- Previous release preserved as backup
- Files restored from backup
- Error logged with details

## ⚠️ Important Notes

### 1. Branch Requirements
- **Staging/test2**: Must be on `staging` branch
- **Production**: Must be on `main` branch
- The script checks `git branch --show-current` and refuses deployment from wrong branch

### 2. .env Preservation
- Remote `.env` file is preserved during deployment
- Local `.env` is NOT overwritten
- If remote `.env` is missing, deployment is aborted

### 3. What Gets Deployed
- ✅ `out/` (Next.js static export)
- ✅ `api/` (PHP endpoints)
- ✅ `data/` (seed data)
- ✅ `.htaccess` (Apache rewrites)
- ✅ `.env` (environment variables)
- ❌ `node_modules` (not deployed)
- ❌ `.git` (not deployed)
- ❌ `storage/` and `cache/` directories

### 3. What Gets Backed Up for Rollback
- Previous release files
- `.env` file
- Database state (preserved through separate backup)

### 4. iOS/PWA Considerations
Ensure these are also deployed:
- `apple-icon.png` (180×180)
- `manifest.webmanifest` 
- `sw.js` (service worker)
- SEO meta tags for social sharing

## 🛠️ Troubleshooting

### Common Issues

**1. Deployment fails at "Missing release file"**
- Ensure `npm run build` completed successfully
- Check that all required files exist in `out/`

**2. Smoke test fails**
- Verify the deployed URL is accessible
- Check PHP API endpoints are functional
- Verify `.env` has correct database credentials

**3. Admin login fails**
- Verify bootstrap credentials: `admin@localhost.test` / `LocalAdmin#2026!`
- Check that PHP MySQL connection works on Hostinger

**3. Horizontal layout on mobile**
- Verify responsive design is enabled
- Check for fixed-width elements

**4. 404 pages for all routes**
- Ensure `.htaccess` is properly deployed
- Verify Apache mod_rewrite is enabled on Hostinger

### Getting Help
- Review `scripts/deploy-hostinger.sh` for detailed logic
- Check `scripts/live-smoke.mjs` for smoke test details
- Verify Hostinger SSH connectivity manually:
  ```bash
  ssh -P 65002 your-user@your-hostname.hostinger.com "pwd"
  ```

---
*Last verified: Build passes, check passes, 28 routes prerendered*