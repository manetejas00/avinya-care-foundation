# Avinya Care Foundation — Design System

Created as part of the from-scratch Next.js redesign. Every token below is wired in `app/globals.css` (`@theme` + `@layer components`) and used by `components/` and `app/` — Tailwind v4 generates the utilities from these variables.

## Brand

- **Name:** Avinya Care Foundation (`AvinyaCareFoundation`)
- **Slogan:** No one should face a health crisis alone.
- **Motif:** Care · Connection · Community
- **Logo:** official emblem/wordmark assets only (`public/assets/logo-emblem.png`, `logo-white.png`, `logo.png`). Never redrawn, recoloured or replaced.
- **Tone:** calm, precise, empathetic, understated. No fabricated claims, no urgency marketing, medical disclaimers kept.

## Colour tokens (OKLCH-derived hex, WCAG AA checked)

| Role | Token | Value | Usage |
|---|---|---|---|
| Primary ink / dark surfaces | `--color-navy-900` | `#0a1730` | hero, dark sections, primary buttons (white text ≥ 15:1) |
| Deepest surface | `--color-navy-950` | `#050d1a` | hero base, footer, dark gradients |
| Elevated dark | `--color-navy-800` / `700` | `#10233f` / `#1a3354` | hovers, nested dark cards |
| Trust secondary | `--color-green-700` | `#145b45` | eyebrows, links, icons (8:1 on white) |
| Trust secondary light | `--color-green-600` | `#1c7258` | focus/inputs, small labels (5.8:1) |
| Green tints | `--color-green-50/100` | `#f0f8f4` / `#dcefe7` | callouts, badges |
| Brand accent | `--color-orange-500` | `#f47528` | accents only (<10%), dark-surface text/focus (6:1 on navy) |
| Accent CTA | `--color-orange-700` | `#b34a0e` | accent buttons with white text (5.3:1) |
| Warm neutrals | `--color-sand-50/100/200` | `#faf8f5` / `#f4f1eb` / `#e9e4da` | page background, alternating sections |
| Lines | `--color-line` | `#e4e0d7` | borders |
| Text | `--color-ink` / `--color-muted` | `#12203a` / `#566176` | body (12.8:1) / secondary (6.2:1) |

Focus ring: `--color-navy-900` on light surfaces, `--color-orange-500` inside `.on-dark` sections (3px, 2px offset, `:focus-visible` only).

## Typography

- **UI / body:** Manrope (`next/font/google`, self-hosted, `display: swap`) → `--font-sans`.
- **Editorial display:** Newsreader serif (`--font-display`), weight 400–600, italic accents.
- **Scale:** display `clamp(2rem, 3.6vw, 3rem)` (section) and `clamp(2.6rem, 5.4vw, 4.4rem)` (page hero); body 1rem–1.05rem; eyebrow 0.72rem / 0.16em tracking / uppercase.
- **Rules:** 3-level hierarchy (eyebrow → display title → body), measure 60–75ch (`prose-editorial`, `max-w-[62ch]`), sentence case, balanced headings (`text-wrap: balance`).

## Spacing, radius, elevation

- 4/8-based spacing; section rhythm via `.section-space` (`clamp(4rem, 8vw, 7rem)`).
- Containers: `.container-site` (max 76rem), `.container-narrow` (max 49rem), mobile padding 1.25rem.
- Radii: cards `--radius-card` 1.25rem (`rounded-card`), controls `rounded-full`/`rounded-xl`.
- Shadows: `--shadow-soft` (resting cards), `--shadow-lift` (hover/dialog).
- Motion easing: `--ease-expo: cubic-bezier(0.16, 1, 0.3, 1)`.

## Components (`components/ui` + `components/site`)

- **Button** (`components/ui/button.tsx`): variants `primary` (navy), `accent` (orange-700), `outline`, `ghost`, `onDark`, `link`; sizes `sm | md | lg | icon`; `asChild` for links.
- **Dialog** (Radix): centered panel on blurred navy overlay, built-in 44px close button, focus trap/return, Escape.
- **Accordion** (Radix): border-separated rows, rotating plus indicator.
- **Fields**: `.field-label`, `.field-input`, `.field-error`, `aria-invalid` styling, dark variants under `.on-dark`.
- **Badge**: tones `navy | green | orange | neutral | onDark`.
- **Site chrome:** sticky `Navbar` with social dropdown + mobile Dialog drawer; `Footer` (CTA strip, explore/get-involved/contact columns, legal row); `SocialDock` (WhatsApp, call, back-to-top).
- **Modals** (single provider `ModalProvider` + `ModalHost`): `DonateModal` (preset/custom amount, project select, UPI panel with QR/copy/claim + 12-digit UTR), `SupportModal`, `ContactModal`, `CsrModal`, `VolunteerModal`, `NewsletterModal`, `FeedbackModal`, `GuideModal` (printable checklist), `DonationGuideModal`; all validate client-side, post to `/api/submit-form`, show loading/success/error states with reference.
- **Domain:** `SmartImage` (WebP `srcset` + intrinsic dimensions), `SectionHeading`, `Counter`, `Reveal`, `HeroVideo`, `NewsSection`, `DiagnosticTestsClient`, `TestCard`, `TestBookingModal`, `TestDetail`, `GalleryClient` + lightbox, `CrowdfundingClient`, `TeamGrid` + profile dialog, `InfoPageView`.

## Motion

- `HeroReveal`: CSS keyframe `hero-enter` (700ms expo-out, 22px rise) — works without JS.
- `Reveal`: progressive-enhancement scroll reveal (IntersectionObserver adds `.reveal-init` only below the fold; `.reveal-in` reveals with opacity/transform transition; 0.6s).
- `Counter`: IntersectionObserver count-up (skipped for reduced motion).
- Hero background video loads only after mount and is skipped for `prefers-reduced-motion`; poster is always rendered.
- Global `prefers-reduced-motion` rule shortens animations/transitions and disables smooth scrolling.

## Accessibility (WCAG 2.2 AA)

- Skip link to `#main`, landmark elements (`header`, `nav`, `main`, `footer`, `section` with labels).
- Visible `:focus-visible` rings; hit targets ≥ 44px for interactive icons.
- Radix dialogs/accordions provide keyboard operation, focus trap and restore; gallery lightbox supports ArrowLeft/Right and swipe.
- Forms use visible labels, `aria-invalid`, `aria-describedby` error ids, `role="alert"` errors, server reference in `role="status"`.
- Reduced-motion paths for all animation; content visible by default (no JS-gated visibility).
- Contrast: body ≥ 4.5:1, large ≥ 3:1; status never color-only (icons/text accompany).


## Admin panel shell

The operations admin panel (`/admin`) reuses the same tokens with a compact application shell:

- Dark navy sidebar (`navy-950`) with orange uppercase eyebrow, white nav links and an active state using a white pill (`bg-white text-navy-900`) mirroring the public navbar's brand mark.
- Warm sand content background (`sand-50`) with white data tables/cards (`rounded-card`, `border-line`, `shadow-soft`).
- Status pills use the semantic palette: green for paid/confirmed/completed/published, orange for pending/rescheduled, red for cancelled/failed.
- Destructive actions use a two-step `ConfirmButton` (armed state switches to the accent colour) instead of browser dialogs.
- Forms reuse `.field-label`, `.field-input` and `.field-error` with the same aria-invalid/aria-describedby pattern as public modals.
- Tables sit in horizontal scroll containers with `min-w-0` parents so mobile layouts never overflow the viewport.
- Admin pages export `noindex` metadata; the login page uses the split brand mark + card composition.
