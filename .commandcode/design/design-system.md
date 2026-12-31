# Avinya Care Foundation — Design System

The frontend is aligned with the Avinya Diagnostics UI system: **Inter** typography, the brand logo palette (navy / blue / orange / green), light gradient heroes, white 14px-radius cards, orange primary buttons and a navy top bar. Tokens live in `app/globals.css` (`@theme` + `@layer components`).

## Brand

- **Name:** Avinya Care Foundation (`AvinyaCareFoundation`)
- **Slogan:** No one should face a health crisis alone.
- **Motif:** Care · Connection · Community
- **Logo:** official emblem/wordmark assets only (`public/assets/logo-emblem.png`, `logo-white.png`, `logo.png`). Never redrawn, recoloured or replaced.
- **Tone:** calm, precise, empathetic, understated. No fabricated claims, medical disclaimers kept.

## Colour tokens

| Role | Token | Value | Usage |
|---|---|---|---|
| Navy ink / dark surfaces | `--color-navy-900` / `950` | `#0b1c3f` | topline, headings, dark sections, footer |
| Navy elevated | `--color-navy-800` / `700` | `#122a58` / `#16366e` | dark gradients, hover surfaces |
| Brand blue | `--color-blue-700` | `#0b4ea2` | links, secondary outline buttons, info accents |
| Blue focus | `--color-blue-600` | `#0f5cc0` | focus rings, inputs |
| Blue tints | `--color-blue-50/100` | `#f3f8ff` / `#e8f0fb` | soft callouts |
| Brand orange | `--color-orange-500` | `#f26b0f` | primary buttons, hero accent line, icon tiles |
| Orange dark | `--color-orange-700` / `600` | `#c2520a` / `#d95d06` | section eyebrows (AA on white), button hover |
| Orange tints | `--color-orange-50/100` | `#fff4ea` / `#ffe9d6` | icon tiles, badges |
| Success green | badge tone | `#2f8f28` on `#eef8ec` | success badges/checks |
| Warm neutrals | `--color-paper-50/100/200` | `#fbf9f6` / `#f6f1ec` / `#efe7df` | page background, alternating sections |
| Lines | `--color-line` | `#e8dfd5` | card borders and hairlines |
| Text | `--color-ink` / `--color-muted` | `#111c36` / `#5c6678` | body / secondary and meta |

Focus ring: `--color-blue-700` on light surfaces, `--color-orange-500` inside `.on-dark` sections (3px, 2px offset, `:focus-visible` only).

## Typography

- **Single family:** Inter (`next/font/google`, self-hosted, `display: swap`) → `--font-sans` and `--font-display`.
- **Headings:** weight 800, tight tracking (-0.02 to -0.032em), balanced wrapping. Hero `clamp(2.35rem, 4.5vw, 4.05rem)`; page hero `clamp(1.9rem, 3.6vw, 2.7rem)`; section titles `clamp(1.5rem, 2.6vw, 2rem)`; card titles ~1.05–1.15rem bold/extrabold.
- **Eyebrow labels:** uppercase, 0.72rem, weight 800, tracking 0.09em, orange (`#c2520a` on light, `#ffb56f` on dark).
- **Hero pattern:** two-line statement — navy first line, brand-orange second line.

## Spacing, radius, elevation

- Section rhythm `.section-space` (`clamp(3.4rem, 6vw, 5rem)`); containers `.container-site` (max 76rem) and `.container-narrow` (max 49rem).
- Cards: `--radius-card` `0.875rem` (14px), white, `border-line`, `--shadow-soft` (`0 2px 6px rgba(11,28,63,.07)`); hover lift with `--shadow-lift` (`0 10px 30px rgba(11,28,63,.09)`) and -2px translate.
- Controls: 10px radius (large hero buttons 14px); badges are compact pills; icon tiles 42px / 11px radius with orange tint.
- Hero visual: white padded frame (`28px` outer radius, `20px` inner media) with floating white info card and a small "Illustrative visual" note.
- Motion: one easing curve `--ease-expo: cubic-bezier(0.23, 1, 0.32, 1)`. Buttons give a `scale(0.97)` press at 150ms.

## Components

- **Header:** navy topline strip (slogan, phone, socials) over a white sticky bar with brand, nav links (orange-50 hover), ghost "Get help" and orange "Support us".
- **Buttons** (`components/ui/button.tsx`): `primary`/`accent` = orange-500 with orange shadow → orange-600 hover; `outline` = white with blue border/text → blue-50 hover; `ghost` = bordered neutral; `onDark`; `link`.
- **Badges:** pill, 0.76rem bold; orange-soft default, green success, neutral, onDark.
- **Cards / sections:** white bordered cards on `paper-50`, section headings via `SectionHeading` (uppercase orange eyebrow, bold title, muted intro).
- **Page heroes:** `.page-hero` navy→blue gradient with orange/green radial glows, white text.
- **Dialogs / Accordion:** Radix, 16px radius, enter animations (opacity + 0.97 scale) with reduced-motion fallback.
- **Modals, Gallery, Crowdfunding, Team, Footer:** same tokens; footer dark navy with 4 columns and square social buttons.
- **Admin panel:** dark navy sidebar, warm paper content area, same buttons/badges/fields, noindex metadata, server-side role checks.
- **Scroll statement (#hero-transition):** pinned scroll-driven typography on `#081638`, sentences cross-fade and words illuminate one by one, final orange "hope." + caption, with static fallback for no-JS/reduced-motion.
