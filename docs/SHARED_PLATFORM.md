# Avinya Shared Platform (NGO side)

The NGO and Diagnostics websites remain on separate domains and brands while sharing one MySQL database per environment using table prefixes:

| Prefix | Owner |
|---|---|
| `acf_` | Avinya Care Foundation (`avinyacarefoundation.org`) |
| `avd_` | Avinya Diagnostics (`diagnostics.avinyacarefoundation.org`) |
| `adm_` | Centralized admin users, roles, permissions and audit logs |

- `api/db.php` activates `AvinyaPrefixedPDO` when `SHARED_DB_ENABLED=true`, transparently rewriting NGO SQL table references to `acf_*`.
- `api/central-admin.php` provides RBAC-filtered module catalogue (`GET ?action=modules`) and HMAC-signed cross-site handoff (`POST ?action=handoff`) using `SHARED_ADMIN_API_SECRET`.
- `components/admin/AdminShell.tsx` includes a role-gated Diagnostics module group linking to the separate Diagnostics admin domain.
- Shared schema, safe migration scripts (`--dry-run`, `--verify-only`), full deployment procedure and QA checklist: see `docs/SHARED_PLATFORM_DEPLOYMENT.md` in `avinya-diagnostics`.

Public forms: only the NGO donation form and the Google-Forms-backed camp preregistration sync remain (`NEXT_PUBLIC_MEMBERSHIP_GOOGLE_FORM_URL` configures the membership Google Form once confirmed). Other public form types and retired booking APIs return HTTP 410 with a WhatsApp URL.

Service areas: NGO is no longer restricted to Virar/Vasai/Mumbai in public copy or `areaServed` schema; office address and verified camp venues remain factual location details.
