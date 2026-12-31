# Avinya Care Foundation — Design System

Created as part of the from-scratch Next.js redesign. Every token below is wired in `app/globals.css` (`@theme` + `@layer components`) and used by `components/` and `app/` — Tailwind v4 generates the utilities from these variables.

## Brand

- **Name:** Avinya Care Foundation (`AvinyaCareFoundation`)
- **Slogan:** No one should face a health crisis alone.
- **Motif:** Care · Connection · Community
- **Logo:** official emblem/wordmark assets only (`public/assets/logo-emblem.png`, `logo-white.png`, `logo.png`). Never redrawn, recoloured or replaced.
- **Tone:** calm, precise, empathetic, understated. No fabricated claims, no urgency marketing, medical disclaimers kept.

## Colour tokens (WCAG AA checked)

Palette direction: **ivory + forest + brand orange** — warm paper surfaces, deep forest-green ink and primary actions, sage as the supporting green, brand orange as a rare accent.

| Role | Token | Value | Usage |
|---|---|---|---|
| Primary ink / dark surfaces | `--color-forest-900` | `#0d2a20` | dark sections, primary buttons (white text ≥ 15:1) |
| Deepest surface | `--color-forest-950` | `#071a13` | hero base, footer, dark gradients |
| Elevated dark | `--color-forest-800` / `700` | `#123a2d` / `#184c3b` | hovers, nested dark cards |
| Supporting green | `--color-sage-700` | `#2f6f57` | labels, links, icons (5.6:1 on paper) |
| Supporting green light | `--color-sage-600` | `#3c8168` | focus/inputs, small labels |
| Sage tints | `--color-sage-50/100` | `#f0f7f3` / `#dcece3` | callouts, badges |
| Brand accent | `--color-orange-500` | `#f47528` | accents only (<10%), dark-surface text/focus (6:1+ on forest) |
| Accent CTA | `--color-orange-700` | `#b34a0e` | accent buttons with white text (5.3:1) |
| Accent hover | `--color-orange-800` | `#983b09` | accent CTA hover (white text) |
| Warm ivory neutrals | `--color-paper-50/100/200/300` | `#fbf8f2` / `#f4efe4` / `#e9e2d2` / `#d9d0bc` | page background, alternating sections, borders |
| Lines | `--color-line` | `#e5ddcd` | hairline borders |
| Text | `--color-ink` / `--color-muted` | `#16281f` / `#5b6a60` | body (13:1+) / secondary & meta (5.4:1) |

Focus ring: `--color-forest-900` on light surfaces, `--color-orange-500` inside `.on-dark` sections (3px, 2px offset, `:focus-visible` only).

## Typography

- **UI / body:** Manrope (`next/font/google`, self-hosted, `display: swap`) → `--font-sans`.
- **Editorial display:** Newsreader serif (`--font-display`), weight 400–600. No italic emphasis on UI copy.
- **Scale:** display `clamp(2rem, 3.6vw, 3rem)` (section) and `clamp(2.6rem, 5.4vw, 4.4rem)` (page hero); body 1rem–1.05rem; eyebrow 0.85rem / semibold / sentence case (no uppercase tracking).
- **Rules:** 3-level hierarchy (eyebrow → display title → body), measure 60–75ch (`prose-editorial`, `max-w-[62ch]`), sentence case, balanced headings (`text-wrap: balance`), `tabular-nums` for figures.

## Spacing, radius, elevation

- 4/8-based spacing; section rhythm via `.section-space` (`clamp(4rem, 8vw, 7rem)`).
- Containers: `.container-site` (max 76rem), `.container-narrow` (max 49rem), mobile padding 1.25rem.
- Radii: cards `--radius-card` 1rem (`rounded-card`), buttons/inputs/filter controls `rounded-[10px]`, badges `rounded-md`, dialogs `18px`. Not every control is a pill — circular radius is reserved for icons/avatars.
- Shadows: `--shadow-soft` (resting cards), `--shadow-lift` (hover/dialog), forest-tinted.
- Motion: one easing curve `--ease-expo: cubic-bezier(0.23, 1, 0.32, 1)`. Hover/press 150–160ms, dialog 220ms, reveal 450ms, hero 600ms. Buttons give a `scale(0.97)` press.

## Components (`components/ui` + `components/site`)

- **Button** (`components/ui/button.tsx`): variants `primary` (forest-900), `accent` (orange-700 → orange-800 hover), `outline`, `ghost`, `onDark`, `link`; sizes `sm | md | lg | icon`; `asChild` for links; 10px control radius, press scale.
- **Dialog** (Radix): centered panel on forest overlay, enter animation (opacity + 0.97 scale, 220ms, reduced-motion opacity only), built-in 44px close button, focus trap/return, Escape.
- **Accordion** (Radix): border-separated rows, rotating plus indicator, height animation via Radix content variable (reduced motion opacity only).
- **Fields**: `.field-label`, `.field-input`, `.field-error`, `aria-invalid` styling, dark variants under `.on-dark`.
- **Badge**: tones `navy | green | orange | neutral | onDark` (internal tone names; forest/sage/orange/white mappings), sentence case, 6px radius.
- **Site chrome:** sticky `Navbar` with social dropdown + mobile Dialog drawer; `Footer` (CTA strip, explore/get-involved/contact columns, legal row); `SocialDock` (WhatsApp, call, back-to-top). Desktop nav is trimmed to About, Services, Crowdfunding, Gallery, News, Contact; the mobile drawer keeps the full list.
- **Modals** (single provider `ModalProvider` + `ModalHost`): `DonateModal` (preset/custom amount, project select, UPI panel with QR/copy/claim + 12-digit UTR), `SupportModal`, `ContactModal`, `CsrModal`, `VolunteerModal`, `NewsletterModal`, `FeedbackModal`, `GuideModal` (printable checklist), `DonationGuideModal`; all validate client-side, post to `/api/submit-form`, show loading/success/error states with reference.
- **Domain:** `SmartImage` (WebP `srcset` + intrinsic dimensions), `SectionHeading`, `Counter`, `Reveal`, `HeroVideo`, `NewsSection`, `TestBookingModal`, `TestDetail`, `TestFallbackView`, `GalleryClient` + lightbox, `CrowdfundingClient`, `TeamGrid` + profile dialog, `InfoPageView`. The public `/diagnostic-tests` catalogue was removed; individual `/test/<id>` detail pages remain.

## Motion

- `HeroReveal`: CSS keyframe `hero-enter` (600ms ease-out, 16px rise) — works without JS.
- `Reveal`: progressive-enhancement scroll reveal (IntersectionObserver adds `.reveal-init` only below the fold; `.reveal-in` reveals with opacity/transform transition; 0.45s, 12px rise).
- `Counter`: IntersectionObserver count-up (skipped for reduced motion).
- Hero background video loads only after mount and is skipped for `prefers-reduced-motion`; poster is always rendered.
- All transitions name their properties; no `transition: all`, no `ease-in` on UI, no `scale(0)` entrances.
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

- Dark forest sidebar (`forest-950`) with orange accent eyebrow, white nav links and an active state using a white surface (`bg-white text-forest-900`) mirroring the public navbar's brand mark.
- Warm ivory content background (`paper-50`) with white data tables/cards (`rounded-card`, `border-line`, `shadow-soft`).
- Status pills use the semantic palette: sage/forest for paid/confirmed/completed/published, warm amber for pending/rescheduled, red for cancelled/failed.
- Destructive actions use a two-step `ConfirmButton` (armed state switches to the accent colour) instead of browser dialogs.
- Forms reuse `.field-label`, `.field-input` and `.field-error` with the same aria-invalid/aria-describedby pattern as public modals.
- Tables sit in horizontal scroll containers with `min-w-0` parents so mobile layouts never overflow the viewport.
- Admin pages export `noindex` metadata; the login page uses the split brand mark + card composition.
