# Admin panel audit

The live authenticated browser rendered a populated gallery with 17 rows. Earlier browser evidence confirms opening the edit form and reading its saved content. The current audit used read-only navigation.

| Module coverage | Observed in browser | Remaining verification |
| --- | --- | --- |
| Dashboard Overview | Sidebar control present | Cards, chart accuracy, activity and responsive layout |
| Website Analytics | Heading reached | Metric accuracy, analytics loading and errors |
| Doctor Appointments | Heading reached, 7 columns | Search, status transitions, patient scoping and deletion rules |
| Diagnostic Bookings | Heading reached, 7 columns | Search, status transitions, role permissions and linked records |
| Doctors Catalog | Heading reached, 6 columns | Create, edit, uploads, delete and public propagation |
| Diagnostic Tests Catalog | Heading reached, 8 columns | Create, edit, delete, pricing validation and propagation |
| Gallery Management | Heading reached, 8 columns, 17 rows | Mutations, uploads, exports and mobile interaction |
| Crowdfunding | Heading reached, 9 columns | Publish, edit, delete and donation relationships |
| Camp Pre-Registrations | Heading reached, 9 columns | Filters, pagination, CSV and sync accuracy |
| Volunteers, contact, newsletter, patient support, donations, feedback and CSR | All eight headings reached, 7 columns each | Empty and populated datasets, exports, permissions and mutations |
| All Form Submissions | Heading reached, 7 columns | Aggregation, filtering, record details and sensitive-data export rules |
| Email Audit Logs and Activity Logs | Both headings reached, 7 columns each | Search, pagination, data redaction and permissions |
| User Management | Heading reached, 6 columns | Create, disable, role transitions and self-protection |
| Platform Settings and Cache Management | Both headings reached | Forms, authorization, validation and recovery |

**Observed feature count.** Twenty-two module views rendered during the desktop pass. The dashboard overview heading was not reverified in that pass. This count concerns navigation and is not a count of verified CRUD functions. No production mutations were performed. The full working, broken, incomplete and unverified feature totals remain unmeasured.

The gallery uses one shared table with search, category selection, advanced filters, edit, delete, and export controls present in the DOM. Button presence establishes appearance only. Full per-module screenshots and post-change screenshots are pending.
