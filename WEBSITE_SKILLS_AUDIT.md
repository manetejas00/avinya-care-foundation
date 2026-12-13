# Avinya Care Foundation website skills audit

## Repository and runtime

| Area | Evidence and implications |
|---|---|
| Frontend | Root HTML pages, shared components in `components/`, CSS in `css/`, and browser JavaScript in `js/`. GSAP is declared as `^3.15.0`. Use framework-independent guidance for responsive design, accessibility, and performance. |
| Backend | `server.mjs` and `services/` implement the Node development adapter. `api/` contains the PHP adapter for Hostinger. The README describes intentionally shared website behavior across these runtimes. Review both entry points when changing an API contract. |
| Language and packages | JavaScript ES modules, browser JavaScript, and PHP. `package.json` declares Node 18 or later. GitHub Actions uses Node 20 and npm uses `package-lock.json`. The manifest has no PHP version or Composer dependency declaration. |
| Storage | Production MySQL uses PDO and SQL migrations in `api/db.php` and `api/migrate.php`. The Node healthcare adapter uses a JSON store via `services/healthcare/healthcareDb.mjs`. Examine `services/submissions/submission-store.mjs` for local submissions. |
| Validation | `npm run build` runs `scripts/preflight.mjs`. `npm test` runs preflight and the selected Node test suites. Additional PHP, HTTP, browser, and integration tests live in `test/`. |
| Hosting and CI | Hostinger shared hosting, `.htaccess`, `docs/HOSTINGER_DEPLOYMENT.md`, `scripts/deploy-remote.mjs`, and GitHub Actions workflows `quality.yml` and `deploy.yml`. |
| Public discovery | `robots.txt`, `sitemap.xml`, `llms.txt`, and public HTML are the starting points for crawl, metadata, and structured data reviews. |
| Protected operations | `admin.html`, PHP admin and authentication endpoints, and Node healthcare and HTTP services are the starting points for role, CRUD, and file access reviews. |
| Media | `assets/`, the doctor and hero frame sequences, and the gallery media audit files cover the principal media workflows. |
| Agent configuration | Codex is the working agent. The tracked `.agents/skills/` inventory contains 12 existing skills and the root has `skills-lock.json`. No root `AGENTS.md` was present at the start. The root inventory showed no `.claude` or `.cursor` directory. |

Existing skills are `animate`, `animate-expo`, `animation-vocabulary`, `apple-design`, `ask-sonner`, `emil-design-eng`, `find-animation-opportunities`, `improve-animations`, `pick-ui-library`, `prototype`, `review-animations`, and `write-swift`. The browser GSAP skills are the closest match for motion work. Expo and Swift guidance has no direct application to this website.

The initial Git status listed edits to `about.html` and `js/team.js`. Treat those as existing user work during validation.

See the [registry](WEBSITE_SKILLS_REGISTRY.md) for the task-to-skill mapping and the [installation report](WEBSITE_SKILLS_INSTALLATION_REPORT.md) for candidate decisions and verification.
