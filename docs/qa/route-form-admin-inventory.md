# Foundation — Route Inventory (Stage 0, generated 2027-01-01)

Source: app/**/page.tsx. Live status column is filled by scripts/live-smoke.mjs runs and the QA report; blank = Not Executed.

| Route | File | Auth | Live status |
|---|---|---|---|
| /about | app/(site)/about/page.tsx | public |  |
| /assistance | app/(site)/assistance/page.tsx | public |  |
| /camps/[id] | app/(site)/camps/[id]/page.tsx | public |  |
| /camps | app/(site)/camps/page.tsx | public |  |
| /camps/view | app/(site)/camps/view/page.tsx | public |  |
| /coming-soon | app/(site)/coming-soon/page.tsx | public |  |
| /contact | app/(site)/contact/page.tsx | public |  |
| /crowdfunding | app/(site)/crowdfunding/page.tsx | public |  |
| /diagnostic-services | app/(site)/diagnostic-services/page.tsx | public |  |
| /donate | app/(site)/donate/page.tsx | public |  |
| /events | app/(site)/events/page.tsx | public |  |
| /gallery | app/(site)/gallery/page.tsx | public |  |
| /get-involved | app/(site)/get-involved/page.tsx | public |  |
| /news | app/(site)/news/page.tsx | public |  |
| / | app/(site)/page.tsx | public |  |
| /privacy | app/(site)/privacy/page.tsx | public |  |
| /services | app/(site)/services/page.tsx | public |  |
| /stories | app/(site)/stories/page.tsx | public |  |
| /terms | app/(site)/terms/page.tsx | public |  |
| /transparency | app/(site)/transparency/page.tsx | public |  |
| /admin/camps | app/admin/camps/page.tsx | admin session |  |
| /admin/gallery | app/admin/gallery/page.tsx | admin session |  |
| /admin/login | app/admin/login/page.tsx | public |  |
| /admin/logs | app/admin/logs/page.tsx | admin session |  |
| /admin | app/admin/page.tsx | admin session |  |
| /admin/settings | app/admin/settings/page.tsx | admin session |  |
| /admin/submissions | app/admin/submissions/page.tsx | admin session |  |
| /admin/users | app/admin/users/page.tsx | admin session |  |

## API endpoints (api/)
- api/activity-logger.php
- api/admin-auth.php
- api/admin-cache.php
- api/admin-data.php
- api/analytics-config.php
- api/booking/EmailService.php
- api/booking/WhatsAppService.php
- api/booking/index.php
- api/cache-manager.php
- api/camp-admin.php
- api/camp-catalog-admin.php
- api/camp-catalog.php
- api/camp-registration.php
- api/camp-store.php
- api/camp-validation.php
- api/camps.php
- api/crowdfunding.php
- api/db.php
- api/donations.php
- api/gallery.php
- api/google-analytics.php
- api/google-form-sync.php
- api/google-volunteer-sync.php
- api/integration/index.php
- api/migrate.php
- api/news.php
- api/password-reset-email.php
- api/password-reset-store.php
- api/rate_limiter.php
- api/security-health.php
- api/site-settings.php
- api/smtp-mailer.php
- api/submit-form.php

## Forms / API-calling components
| File | <form> count | API call sites |
|---|---:|---:|
| app/(site)/camps/view/page.tsx | 0 | 1 |
| app/admin/gallery/page.tsx | 0 | 1 |
| app/admin/login/page.tsx | 3 | 0 |
| app/admin/settings/page.tsx | 1 | 2 |
| app/admin/submissions/page.tsx | 0 | 2 |
| app/admin/users/page.tsx | 0 | 1 |
| components/admin/CampManager.tsx | 0 | 3 |
| components/site/camps/CampsClient.tsx | 0 | 1 |
| components/site/ComingSoonClient.tsx | 1 | 1 |
| components/site/donate/DonateExperience.tsx | 1 | 1 |
| components/site/home/HomeSections.tsx | 1 | 1 |
| components/site/modals/DonateModal.tsx | 1 | 1 |
| components/site/modals/SimpleModals.tsx | 7 | 1 |

## Admin modules
- /admin/camps (app/admin/camps/page.tsx)
- /admin/gallery (app/admin/gallery/page.tsx)
- /admin/login (app/admin/login/page.tsx)
- /admin/logs (app/admin/logs/page.tsx)
- /admin (app/admin/page.tsx)
- /admin/settings (app/admin/settings/page.tsx)
- /admin/submissions (app/admin/submissions/page.tsx)
- /admin/users (app/admin/users/page.tsx)
