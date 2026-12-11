# Project audit report

## Initial verdict

**NOT READY for unrestricted release approval.** The baseline identified credential handling and table usability issues. This is a preliminary audit. Route coverage, production schema verification, and complete visual and workflow verification remain open.

## Architecture

- Public pages are static HTML with shared CSS, components, and browser JavaScript. The home and doctor pages have dedicated frame sequences. The gallery fetches published data and renders filters and a lightbox client-side.
- The admin is a 5,310-line HTML and JavaScript page with a shared table, several specialized renderers, and modal forms. The PHP admin endpoint is 1,263 lines. Node also implements admin and public routes in a 2,760-line entry point.
- Production on Hostinger serves PHP and PDO-backed data. The Node healthcare service uses a JSON-backed store for the corresponding domain. Matching route names do not establish storage, role, or response parity.
- Build preflight checks source syntax. GitHub Actions gates deployment through the quality workflow and then deploys to Hostinger. Deployment and migration are separate operational concerns.
- Main areas for deeper tracing are form ingestion, appointment and diagnostic workflows, Google Forms sync, notification delivery, gallery, crowdfunding, and role-specific admin access.

## Findings

The [issue register](ISSUE_REGISTER.md) lists evidence and status. The [admin report](ADMIN_PANEL_AUDIT.md) records the browser coverage. The [performance](PERFORMANCE_AUDIT.md) and [security](SECURITY_AUDIT.md) reports state measurement limits. No production configuration or data was changed during this audit.

## Test baseline

Build preflight passed. The configured test suite ran 58 tests with loopback access and returned 56 passes and two failures. In `test/camp-registration.test.mjs` the consent validation case received HTTP 410 where the test expected 422, and the optional-email case lacked the expected `SKIPPED` result. The same suite passes a closing-time boundary test. The registration fixture and clock dependency need isolation before deciding whether production behavior is incorrect.

## Remediation implemented locally

Removed the public admin credential hint and hardcoded deployment and bootstrap password fallbacks. Existing administrators are preserved when the user seeder runs. Gallery seeding inserts missing records without clearing the table. The shared admin table is keyboard-focusable and adds narrow-screen scrolling guidance and 44 px controls. Registration tests now control the request clock while production continues to use the actual clock.
