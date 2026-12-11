# Security audit

The review used read-only observations and source inspection. This baseline contains no credential values or attack procedures.

| ID | Severity | Evidence | Impact and remediation |
| --- | --- | --- | --- |
| AUD-01 | Critical | Public admin sign-in markup rendered a credential hint in the live browser. The corresponding markup is in `admin.html`. | Remove the hint and public autofill, rotate potentially exposed account credentials, revoke affected sessions, and review authorized access logs. Verify the signed-out response no longer contains credentials. |
| AUD-02 | High | `scripts/deploy-remote.mjs` contains a literal fallback credential. | Remove the fallback, rotate the affected credential, inspect deployment history, and use managed credentials with least privilege. |
| AUD-03 | High | Force-seed logic in `api/db.php` can clear the gallery table. | Replace routine release seeding with a scoped, backed-up update and test rollback on a disposable database. |

Authorization across all roles and actions, upload handling, session lifecycle, rate limits, XSS, CSRF, database query safety, dependency advisories and header coverage still require dedicated verification. This report is not release sign-off.
