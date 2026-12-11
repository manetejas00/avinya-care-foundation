# Issue register

| ID | Module | Issue | Severity | Impact | Evidence | Recommendation | Priority | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AUD-01 | Admin auth | Credential hint present on signed-out screen | Critical | Potential credential disclosure | Live browser and `admin.html` | Remove the hint, rotate credentials and review sessions | P0 | Open |
| AUD-02 | Deployment | Literal fallback credential in deployment code | High | Potential deployment access exposure | `scripts/deploy-remote.mjs` | Replace with managed credentials and rotate | P0 | Open |
| AUD-03 | Database | Force gallery seed clears the table | High | Admin content can be lost during a forced seed | `api/db.php`, `seedGalleryFromJSON` | Adopt scoped transactional updates and verify restore | P1 | Open |
| AUD-04 | Admin listings | Wide gallery table requires substantial scrolling on small screens | Medium | Rightmost actions are offscreen initially | Live 320 px measurement, 977 px table in 286 px wrapper | Adapt mobile layout and add discoverable scrolling for wide tables | P2 | Open |
| AUD-05 | Architecture | Similar domains maintained across separate runtimes and stores | Medium | Changes can behave differently in development and production | `server.mjs`, `api/admin-data.php`, `services/healthcare/healthcareDb.mjs` | Add focused parity tests and document authoritative paths | P1 | Open |
| AUD-06 | Performance | Large disk footprint across frame assets | Low | Potential mobile transfer and decode cost requires measurement | 39 MiB desktop, 23 MiB mobile, 32 MiB doctor frames | Measure runtime budgets before changing loading | P2 | Open |
| AUD-07 | Registration tests | Two API integration assertions fail on the current baseline | Medium | Full suite cannot provide a clean release signal | `test/camp-registration.test.mjs`, tests at lines 41 and 64 | Isolate event clock and storage fixture, then retest API behavior | P1 | Open |

Baseline totals cover only these documented findings. Critical 1, High 2, Medium 3, Low 1. A project health score remains unscored until functional, schema, performance and viewport coverage is complete.
