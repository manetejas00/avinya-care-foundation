# HTML cleanup inventory

## Scope and rule

Audited the 34 HTML files tracked on `main` before cleanup. A file was removed only when it had no current source, server, deployment, documentation UI, or template use. This inventory concerns **tracked source-tree files**, not generated output under ignored `out/` or `.next/`.

## Removed (1)

| Path | Evidence |
| --- | --- |
| `_not-found.html` | Duplicate of the tracked `404.html` (same SHA-256). No source or configuration refers to this root copy; `.htaccess` explicitly serves `/404.html` for errors. Next generates its own ignored `out/_not-found.html` during `npm run build`. |

## Retained (33)

| Location | Files | Why retained |
| --- | --- | --- |
| Root public pages (23) | `404.html`, `about.html`, `assistance.html`, `camps.html`, `coming-soon.html`, `contact.html`, `crowdfunding.html`, `diagnostic-services.html`, `donate.html`, `events.html`, `faqs.html`, `gallery.html`, `get-involved.html`, `index.html`, `news.html`, `privacy.html`, `services.html`, `stories.html`, `terms.html`, `transparency.html`, `admin.html`, `camps/view.html`, `camps/free-cancer-screening-mega-health-camp-nov-2026.html` | `npm start` (`server.mjs`) serves HTML from the repository root, including clean-URL `.html` fallbacks. The production deployment builds fresh HTML in `out/` rather than copying these tracked copies, but the local Node static-server path still uses them. `404.html` is also the configured Apache error page in `.htaccess`. |
| Admin route pages (7) | `admin/camps.html`, `admin/gallery.html`, `admin/login.html`, `admin/logs.html`, `admin/settings.html`, `admin/submissions.html`, `admin/users.html` | Same root-based Node static serving and clean-URL fallback; retain for that supported path. |
| PHP template (1) | `api/templates/camp-confirmation.html` | Read by the camp registration, camp admin, Google Form sync, and admin data PHP endpoints to build email content. |
| Standalone documentation pages (2) | `.commandcode/design/design-system.html`, `docs/agent-system/ui/index.html` | Design-system preview and the agent/skill directory UI; not part of the website export, but useful standalone documentation. The latter loads its sibling CSS and JS. |

## Build and deployment distinction

`next.config.ts` enables `output: 'export'` outside development. `scripts/deploy-hostinger.sh` copies `out/.`, `api/.`, `data/.`, and `.htaccess` into a release, and checks the **generated** `index.html`, `404.html`, and `admin.html`. Never remove those generated deployment entry points; they are recreated by the build and are intentionally ignored by Git. Root HTML cleanup does **not** update a deployed website or remove files from an existing remote release.

## Verification

- Compared root `404.html` and `_not-found.html` hashes before deletion; checked `.htaccess`, `next.config.ts`, `server.mjs`, and the deployment script.
- Repository searches found no reference to the root `_not-found.html` copy. The Node server's generic static serving technically allows direct requests to arbitrary root HTML files, but there is no configured route or known link to this duplicate.
- `npm test`: 75 passed, 3 skipped (SQLite CLI unavailable); preflight passed, with PHP lint skipped because the PHP runtime is unavailable.
- `npm run build`: passed; the static export generated 37 routes, including the generated 404 and `_not-found` pages. No deployment was performed.
