# Avinya Care Foundation — healthcare UI/UX redesign report (2027-01-01)

Branch: `feature/healthcare-ui-ux-redesign` (base commit `e982106` on `fix/responsive-audit-2027-01-01`). No production deploy was performed.

## Implemented
- **WhatsApp enquiry system:** `lib/whatsapp.ts` (encoded prefilled `WHATSAPP_TEMPLATES`, official number `https://wa.me/917447441116`) + `components/site/WhatsAppButton.tsx`. No medical or personal information is ever interpolated into messages.
- **Public forms removed:** Support / Contact / CSR / Volunteer / Newsletter / Feedback / Guide modals (`SimpleModals.tsx` deleted; `ModalHost` now only renders `DonateModal` and `DonationGuideModal`), homepage contact form, contact page form, coming-soon notify form, public camp Google Form links, public volunteer Google Form links. Donation flow (UPI + manual verification) and membership flow preserved.
- **Homepage rebuilt** in the requested 22-section order (`app/(site)/page.tsx` + `components/site/home/HomeSections.tsx` + `content/home.ts`): light hero “Early Awareness. Timely Care. A Healthier Tomorrow.” with CTAs, mission, vision, RAC Project (pending-content state), awareness, affordable care, programmes, camps, patient support, about, team, members teaser, partners, gallery preview, verified impact (no fabricated numbers), free membership, CSR, donate, Diagnostics bridge, FAQ, contact.
- **New pages:** `/mission`, `/members` (approved member names only, alphabetical + search + A–Z nav, no PII; empty until consent-confirmed data is added to `data/approved-members.json`), `/rac-project` (honest “details being verified” state — `content/racProject.ts` is gated `enabled: false`, nothing invented).
- **Camps:** navigation label “Our Health Camps”, Upcoming / Completed tabs with status badges (Registration Open, Upcoming, Completed, Registration Closed, Ongoing, Cancelled), full camp details (services, eligibility, venue, photos), WhatsApp enquiries instead of registration forms; admin CampManager and backend unchanged.
- **Light UI:** Navbar/Footer rewritten light; `PageHero` + `InfoPage` converted to light theme; green healthcare tokens added; scroll/motion removed (`Reveal` neutralised, `ScrollTypography`, `HeroVideo`, `Counter` deleted); mobile sticky action bar (Home · Camps · Membership · WhatsApp) with safe-area padding.
- **Gallery:** light grid, six required category groups (mapped from catalogue categories), search, accessible dialog lightbox with keyboard/touch controls and captions.
- **Fake data removed:** `IMPACT` animated counters (250+/150+/50+/25+), unattributed `COMMUNITY_VOICES` testimonials, synthetic `/api/google-analytics` metrics (now honest `not_configured`, no fabricated metrics; `diagCount` bug gone), hardcoded `securityScore: '100%'` claims.
- **FAQ content fixed:** membership answer, WhatsApp/phone instead of contact-form and Google-Form references; stale claims corrected.
- **SEO/A11y:** metadata + canonical/OG per new pages, breadcrumb JSON-LD, FAQ JSON-LD, sitemap updated (`/mission`, `/members`, `/rac-project`), focus styles/reduced-motion preserved, semantic headings/labels added on new sections.
- **Cross-site links:** Footer + `DiagnosticsBridge` + `DiagnosticsCatalogue` now point to Diagnostics routes `/tests`, `/health-packages`, `/eye-care`, `/insurance`, `/cancer-screening` (verified production domain `diagnostics.avinyacarefoundation.org`).

## Verification (measured)
- `npx tsc --noEmit`: clean.
- `npm test`: **75 pass, 0 fail, 3 skipped** (includes new `test/healthcare-redesign.test.mjs` covering WhatsApp encoding, form removal, homepage section order, fake-stat absence, members privacy, content gating, camps WhatsApp, motion removal, cross-site links).
- `npm run build`: static export succeeds (all routes incl. `/mission`, `/members`, `/rac-project`).
- Playwright web QA against `out/` (1440 + 390): 46 page checks, **0 failures, 0 console errors, 0 horizontal overflow**, 13 screenshots in `docs/qa/screenshots/redesign/`; results JSON in `docs/qa/redesign/browser-qa-results.json`.
  - Homepage shows sections in order, hero text correct, 18 WhatsApp links (16 with prefilled `text=`), no old “250+” counters.
  - `/members`: empty state + “Become a Member — Free” falls back to prefilled WhatsApp membership enquiry (official form URL pending).
  - `/camps`: tabs “Upcoming Camps (0) / Completed Camps (1)”, WhatsApp enquiry buttons present.
  - `/admin` client gate redirects unauthenticated visitors to `/admin/login`.
- No production deploy; Lighthouse and live-site mutation tests were **not** run in this session.

## Owner confirmations still required
1. Official free-membership Google Form URL (set `MEMBERSHIP_FORM_URL` in `content/brand.ts`).
2. Approved member names with consent for `data/approved-members.json`.
3. Verified RAC Project content for `content/racProject.ts`.
4. 12AB / 80G / CSR-1 registration numbers for exact public display (page currently states they are available on request).
5. Static export root artifacts: `out/` is fresh, but committed root-level exported HTML (`index.html`, etc.) is regenerated at deploy time by the Hostinger deploy flow — run the build/deploy prep before publishing.

## Rollback
All work is committed on `feature/healthcare-ui-ux-redesign`; the previous state is `fix/responsive-audit-2027-01-01` (`e982106`). Production was not modified.
