# AvinyaCareFoundation Design System

**Project**: AvinyaCareFoundation - Healthcare & Cancer Awareness NGO Platform
**Stack**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
**Purpose**: Nonprofit healthcare platform serving Vasai–Virar and Mumbai communities

---

## 1. Brand & Visual Identity

> **2027 redesign note:** the tokens below are now defined in `app/globals.css` (`@theme`).
> The Foundation uses a premium light theme: warm off-white surfaces (`#fbf9f6`), soft healthcare blue
> (`#0b4ea2` family) as primary, healthcare green (`#2f8f5b` family) as the trustworthy secondary accent, and
> the original brand orange (`#f26b0f`) kept for CTAs and section labels. Navy (`#0b1c3f`) remains the ink colour.
> No dark page themes, no scroll-triggered animations, minimal shadows, radius ≤ 12–14px, 44px+ touch targets.
> All public enquiries use contextual WhatsApp buttons; the only public forms are the donation flow and the
> membership Google Form (URL pending).

### Primary Color Palette (current tokens)
- **Navy**: `#0b1c3f` — Primary ink and headings (navy scale 50–950)
- **Blue**: `#0b4ea2` — Primary links and secondary actions (blue 50–800)
- **Green**: `#2f8f5b` — Healthcare trust accents, verified facts (green 50–800)
- **Orange**: `#f26b0f` — Primary CTAs and section labels (orange 50–800)
- **Paper**: `#fbf9f6` — Warm off-white surfaces (paper 50–300)
- **Ink**: `#111c36` — Primary body text (accessible contrast)
- **Muted**: `#5c6678` — Secondary text
- **Line**: `#e8dfd5` — Soft borders

### Brand Values Reflected in Design
- **Trust**: Navy conveys reliability and professionalism
- **Compassion**: Warm orange accents show care and attention
- **Clarity**: Clean paper backgrounds, clear typography
- **Accessibility**: High contrast ratios, focus-visible states

---

## 2. Typography System

### Base Scale (Tailwind v4)
| Scale | CSS Class | Purpose |
|-------|-----------|---------|
| `text-xs` | `0.75rem` | Caption, meta text |
| `text-sm` | `0.875rem` | Body secondary, labels |
| `text-base` | `1rem` — **Base** | Body paragraph text |
| `text-lg` | `1.125rem` | Body lead, form descriptions |
| `text-xl` | `1.25rem` | Section headers |
| `text-2xl` | `1.5rem` | Major section headers |
| `text-3xl` | `1.875rem` | Page hero main titles |
| `text-4xl` | `2.25rem` | Major hero headlines |
| `text-5xl` | `3rem` | Hero main headline (hero sections) |

### Font Family
- **Primary**: `Inter`, system-ui, sans-serif — Modern, readable, accessible
- **Headings**: `Inter` with weight variants — Consistent with body

### Line Height
- **Base**: `1.5` — Paragraph text
- **Tight**: `1.25` — Headings, labels
- **Relaxed**: `1.625` — Long-form text

### Letter Spacing
- **Tighter**: `-0.025em` — Tight headings
- **Normal**: `0em` — Body text
- **Wider**: `0.025em` — Capitals, badges

### Accessible Contrast Requirements
- **Normal text**: 4.5:1 minimum (WCAG AA)
- **Large text**: 3:1 minimum (WCAG AA)
- **UI components**: 3:1 minimum (borders, icons, inactive states)

---

## 3. Color Tokens (Tailwind CSS v4)

```css
:root {
  --color-primary: #1e293b;
  --color-primary-foreground: #f8fafc;
  --color-accent: #ff6b35;
  --color-accent-foreground: #ffffff;
  --color-muted: #64748b;
  --color-muted-foreground: #f1f5f9;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-background: #f8fafc;
  --color-background-alt: #ffffff;
  --color-card: #ffffff;
  --color-border: #e2e8f0;
  --color-border-subtle: #e2e8f0;
  --color-ring: #ff6b35;
}
```

### Color Usage Rules
- **Primary text**: `var(--color-ink)` or `#0f172a` on white/light backgrounds
- **Links**: `var(--color-accent)` with `:hover` state, distinguishable from body text
- **Borders**: `var(--color-border)` or `var(--color-border-subtle)` for subtle separation
- **Status tags**: Use `var(--color-success)` for verified/active, `var(--color-warning)` for pending, `var(--color-error)` for failed
- **Accent elements**: `var(--color-accent)` for primary CTAs, focus states
- **Disabled states**: `var(--color-muted)` with 50% opacity on text, reduced contrast on borders

### Dark Mode
- **Not currently implemented** — project uses light theme only with `bg-paper-50` / `bg-navy-950` patterns
- If dark mode added later: `color-scheme: light dark`, `dark:` Tailwind variants, ensure 4.5:1 contrast in both modes

---

## 4. Spacing & Layout Grid

### Spacing Scale (8px base, scaled by 2)
| Scale | CSS Class | Pixels |
|-------|-----------|--------|
| `0` | `space-0` | `0px` |
| `1` | `space-1` | `0.25rem` (4px) |
| `2` | `space-2` | `0.5rem` (8px) |
| `3` | `space-3` | `0.75rem` (12px) |
| `4` | `space-4` | `1rem` (16px) |
| `5` | `space-5` | `1.25rem` (20px) |
| `6` | `space-6` | `1.5rem` (24px) |
| `8` | `space-8` | `2rem` (32px) |
| `10` | `space-10` | `2.5rem` (40px) |
| `12` | `space-12` | `3rem` (48px) |
| `16` | `space-16` | `4rem` (64px) |
| `20` | `space-20` | `5rem` (80px) |

### Layout Containers
- **Site container**: `container-site` — max-width `64rem` (1024px) with `mx-auto`
- **Admin max-width**: `max-w-7xl` — `80rem` (1280px) with `mx-auto`
- **Grid gutters**: `gap-4` (16px) as standard, `gap-6` (24px) for spacious layouts

### Responsive Breakpoints
| Label | Min-width | CSS |
|-------|-----------|-----|
| `sm` | `640px` | `@media (min-width: 640px)` |
| `md` | `768px` | `@media (min-width: 768px)` |
| `lg` | `1024px` | `@media (min-width: 1024px)` |
| `xl` | `1280px` | `@media (min-width: 1280px)` |
| `2xl` | `1536px` | `@media (min-width: 1536px)` |

### Mobile-First Principle
- All layouts stack vertically on mobile < 640px
- Horizontal space optimized, touch targets ≥ 44×44px
- No horizontal scrolling on any device

---

## 5. Border Radius & Shadows

### Border Radius
| Usage | CSS Class | Radius |
|-------|-----------|--------|
| Default cards/blocks | `rounded-card` | `0.5rem` (8px) |
| Buttons (small) | `rounded` | `0.375rem` (6px) |
| Buttons (large) | `rounded-lg` | `0.5rem` (8px) |
| Avatars/photos | `rounded-full` | `9999px` (circle) |
| Minimal separation | `rounded-md` | `0.3rem` (4.8px) |
| Subtle fields | `rounded` | `0.375rem` (6px) |

### Shadows
| Usage | CSS Class | Shadow |
|-------|-----------|--------|
| Default cards | `shadow-soft` | `0 1px 2px 0 rgba(0,0,0,0.05)` |
| Elevated sections | `shadow-lift` | `0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)` |
| Modal/dialogs | `shadow-xl` | `0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)` |
| Focus rings | `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-ring)]` | Accent ring |

### Shadow Rules
- **Never** use `shadow-2xl` or `shadow-3xl` on non-modal elements
- **Always** include `transition-shadow` (0.15s) on interactive elements
- **Remove** box-shadow on disabled states, replace with reduced opacity

---

## 6. Elevation & Layering

### Z-Index Scale
| Purpose | CSS Class | Z-index |
|---------|-----------|---------|
| Base layers | `z-paper` | `1` |
| Navbars, headers | `z-navbar` | `10` |
| Modals, dialogs, popovers | `z-modal` | `100` |
| Tooltips, dropdowns | `z-tooltip` | `20` |
| Notifications, toasts | `z-toast` | `1000` |
| SVG icons, decorative elements | `z-1` to `z-10` | `1-10` |

### Stacking Rules
- **Modals** must always have `z-modal` (100) or higher
- **Tooltips/menus** should be `z-tooltip` (20) but below modals
- **Toasts** (sonner) use `z-toast` (1000) — highest priority
- **Never** let navbars or headers exceed `z-navbar` (10) when modals are open

---

## 7. Iconography

### Icon System
- **Library**: `lucide-react` — consistent, accessible icon set
- **Size context**: 
  - Inline with text: `h-4 w-4` (1rem) or `h-5 w-5` (1.25rem)
  - Buttons: `h-5 w-5` or `h-6 w-6`
  - Badges/labels: `h-4 w-4`
  - Section headers: `h-6 w-6`
  - Large hero: `h-8 w-8` or `h-10 w-10`
- **Placement**: Always left of text or as standalone, never as label replacement
- **Accessibility**: `aria-hidden="true"` when purely decorative; provide meaningful `alt` text or `role="presentation"` when context provides meaning

### Icon Color
- **Default**: `text-muted` (64748b) on white/light, `text-white` on dark
- **Accent**: `text-orange-500` or `text-green-600` for status indicators
- **Hover/focus**: `text-navy-900` or accent color with `hover:text-*`

### Icon Rules
- **Never** use emoji as icons
- **Always** include `aria-hidden="true"` for purely decorative icons
- **Provide** accessible labels on parent text, not on the icon itself
- **Svg** files in `public/assets/icons/` follow the same naming convention

---

## 8. Component Guidelines

### Buttons
| Variant | Class Pattern | Usage |
|---------|--------------|-------|
| Primary | `bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:bg-orange-600` | Primary CTAs |
| Secondary | `bg-white text-[var(--color-primary)] border border-[var(--color-border)] hover:bg-orange-50` | Secondary actions |
| Outline | `border border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-orange-50` | Tertiary actions |
| Ghost | `bg-transparent text-[var(--color-primary)] hover:bg-orange-50` | Inline or minimal |
| Danger | `bg-red-50 text-red-800 border border-red-200 hover:bg-red-100` | Destructive actions |
| Success | `bg-[#eef8ec] text-[#2f8f28] border border-[#abefc6]` | Verified/positive actions |

**Button Rules:**
- **Minimum height**: `h-10` (40px), `h-12` (48px) for large
- **Minimum width**: `w-24` (96px) for text, `w-8` (32px) for icon-only
- **Focus state**: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-ring)]`
- **Disabled**: `opacity-50 cursor-not-allowed`, remove box-shadow, reduce contrast
- **Loading**: `aria-busy`, spinners inside button, disable click prevention

### Form Fields
| Element | Class Pattern | Label Requirements |
|---------|--------------|-------------------|
| Input | `field-input h-11 rounded-[10px] pl-10` | **Always** have visible `<Label>`; placeholder-only labels violate accessibility |
| Select | `field-input h-11 rounded-[10px] pl. pl-10 pr-12` | Label always required |
| Textarea | `field-input h-24 rounded-[10px] pl-10 resize-y` | Label always required |
| Checkbox | `h-4 w-4 accent-[var(--color-blue-600)]` + visible `<Label>` | Label mandatory |
| Radio group | Visible labels for each option | Group label + individual labels |
| Error messages | `text-sm text-red-800 mt-1` | Display **below** field, not placeholder-only |
| Helper text | `text-[0.78rem] text-muted mt-1` | Optional, above or below field |

**Form Rules:**
- **Never** use placeholder as label substitution
- **Always** associate `<Label>` with `htmlFor`/`id` pairing
- **Error summary** at top of form for multiple errors (optional)
- **Focus management**: Move focus to first error on submit
- **Progressive disclosure**: Show advanced fields conditionally

### Cards & Containers
| Component | Class Pattern | Description |
|-----------|--------------|-------------|
| Card | `rounded-card border border-line bg-white p-5 shadow-soft md:p-6` | Standard content container |
| Elevated card | `rounded-card border border-line bg-white shadow-lift p-6` | Cards with lifted shadow |
| Paper background | `bg-paper-50` | Lightest background, sections |
| Namespace background | `bg-navy-950` | Dark navbars/sidebars |
| Section | `section-space py-16 md:py-20` | Vertical spacing for content sections |
| Container | `container-site mx-auto max-w-7xl` | Max-width 1024px with centering |

### Tables
| Element | Class Pattern | Accessibility |
|---------|--------------|---------------|
| Table | `w-full min-w-[640px] rounded-card border border-line bg-white shadow-soft` | Wrapper with border-radius |
| Caption | `sr-only` | Visually hidden, announced by screen readers |
| Header cells | `whitespace-nowrap border-b border-line/70 px-4 py-3 text-[0.78rem] font-bold text-muted` | `scope="col"` |
| Cells | `border-b border-line/70 px-4 py-3 align-top text-ink` | Consistent vertical alignment |
| Sortable headers | `aria-sort ascending/descending` | State management |
| Pagination | `aria-label="Table pagination"` | Screen reader friendly |

### Modals & Dialogs
| Element | Requirements |
|---------|-------------|
| Modal overlay | `fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-md` |
| Modal content | `relative z-10 w-full max-w-md mx-auto rounded-lg border border-white/10 p-6 shadow-xl` |
| Focus trap | `aria-modal="true"`, `role="dialog"`, `Esc` closes |
| Focus return | Focus returns to triggering element on close |
| ESC key | Must close modal, focus management required |

### Navigation
| Pattern | Requirements |
|---------|-------------|
| Breadcrumb | `aria-label="Breadcrumb"`, `aria-current="page"` for active |
| Sidebar | Collapsible, `aria-label="Admin sections"`, persistent state in `localStorage` |
| Mobile drawer | `role="dialog"`, `aria-modal="true"`, `Esc` closes, backdrop clicks close |
| Bottom nav (if used) | ≤ 5 items, `aria-label="Main navigation"` |

---

## 9. Accessibility (WCAG 2.2 AA) — CRITICAL

### Contrast Requirements
- **Normal text**: Minimum 4.5:1 contrast ratio
- **Large text (18pt+, or 14pt+ bold)**: Minimum 3:1 contrast ratio
- **UI components & graphics**: Minimum 3:1 contrast ratio
- **Focus visible**: 3:1 against adjacent colors, customizable ring

### Keyboard Navigation
- **Tab order**: Logical, DOM order preserved, no logical traps
- **Focus visible**: Visible focus indicator on all interactive elements
- **Skip links**: `Skip to main content`, `Skip to admin content` for admin panels
- **Escape key**: Close modals, dismiss dropdowns, exit fullscreen
- **Enter/Space**: Activate buttons, checkboxes, radio buttons

### ARIA & Semantic HTML
- **Landmarks**: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` with appropriate ARIA labels
- **Required ARIA**: `aria-label`, `aria-labelledby`, or `aria-describedby` when meaning not clear from context
- **Live regions**: `role="status"` for toast/notification messages, `aria-live="polite"` or `assertive`
- **Error identification**: `aria-invalid="true"` on invalid fields, `aria-describedby` pointing to error message
- **Button labels**: Descriptive text, not just icons (icon-only buttons need `aria-label`)

### Reduced Motion
- **Respect `prefers-reduced-motion`**: `motion-safe:...` Tailwind variants
- **Transitions**: 150ms max for color/opacity/scale; avoid animating width/height/left/right
- **Exit animations**: Exit faster than enter (0.15s exit vs 0.2s enter)
- **No automatic carousels** without pause-on-hover and user control

### Touch Targets
- **Minimum size**: 44×44px for all tap targets
- **Spacing**: 8px minimum between touch targets
- **Hover vs tap**: Hover styles should not be the only indicator of interactivity
- **Zoom**: Page should not break or require horizontal scrolling when zoomed to 200%

---

## 10. Responsive Behavior

### Mobile-First Approach
- **Stack first**: All layouts arrange vertically on mobile, then add horizontal columns as space allows
- **Touch-first**: 44×44px minimum tap targets, 8px spacing between touch targets
- **No horizontal scroll**: `overflow-x:hidden` on body, ensure components don't overflow
- **Font scaling**: Text scales fluidly with `clamp()` between breakpoints

### Breakpoint Strategy
| Screen | Layout Strategy |
|--------|----------------|
| < 640px (sm) | Single column, full-width touch targets, hide secondary actions |
| 640px – 767px (sm) | Two-column layouts where appropriate, stacked navigation |
| 768px – 1023px (md) | Three-column layouts, expanded navigation, dashboard grids |
| 1024px – 1279px (lg) | Full feature set, tables with horizontal scroll if needed |
| 1280px+ (xl) | Complete layouts, complex data tables, multi-column grids |

### Common Responsive Patterns
- **Navigation**: Collapsible sidebar on desktop (`w-64` expanded, `w-[4.75rem]` collapsed), hamburger menu → mobile drawer
- **Grids**: `grid-cols-1` → `grid-cols-2` (sm) → `grid-cols-3` (lg) → `grid-cols-4` (xl)
- **Tables**: Horizontal scroll wrapper `overflow-x-auto` on mobile, condensed columns on desktop
- **Images**: `max-w-full h-auto`, `object-cover`, `object-center`, WebP/AVIF formats with fallbacks

---

## 11. Animation & Motion

### Motion Principles
- **Purpose**: Motion conveys meaning, hierarchy, and relationships
- **Performance**: Use transform/opacity, not width/height/padding
- **Respect**: `prefers-reduced-motion` media query
- **Natural**: Easing functions that feel natural (cubic-bezier values)

### Animation Token Library
| Animation | Duration | Easing | Usage |
|-----------|----------|--------|-------|
| Micro-interaction | 150ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Button hover, input focus |
| Standard transition | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Page transitions, accordion |
| Complex transition | 300ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Modal open/close, drawer |
| Exit only | 100ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Faster than enter |
| Stagger children | 150ms + index*50ms | `cubic-bezier(0.4, 0, 0.2, 1)` | List entries, grid items |

### GSAP (GreenSock Animation Platform) — When Used
- **Prefer** CSS transitions for simple hover/focus states
- **Use GSAP** for:
  - Complex sequence animations
  - Scroll-driven animations
  - Staggered reveals on load
  - Performance-critical animations needing precise control
- **GSAP configs** from skill search:
  - `gsap.from(".class", { opacity: 0, y: 20, duration: 0.7, ease: "power2.out", stagger: 0.1 })`
  - `gsap.to(".class", { x: 0, duration: 0.5, ease: "power2.out" })`
  - `gsap.timeline({ defaults: { ease: "power2.out" } })`

### Reduced Motion Override
- **All transitions** must have a `motion-reduce:` variant that removes animation
- **Example**: `motion-reduce:transition-none`, `motion-reduce:duration-0`
- **Test** with browser devtools `prefers-reduced-motion` media query

---

## 12. Design Tokens (Machine-Readable)

### CSS Custom Properties (Printed via `--tokens css` command)
```css
:root {
  --color-primary: #1e293b;
  --color-primary-foreground: #f8fafc;
  --color-accent: #ff6b35;
  --color-accent-foreground: #ffffff;
  --color-muted: #64748b;
  --color-muted-foreground: #f1f5f9;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-background: #f8fafc;
  --color-background-alt: #ffffff;
  --color-card: #ffffff;
  --color-border: #e2e8f0;
  --color-ring: #ff6b35;
  --font-family: "Inter", system-ui, sans-serif;
  --font-size-base: 1rem;
  --line-height-base: 1.5;
  --spacing-1: 0.25rem;
  --spacing-2: 0.5rem;
  --spacing-3: 0.75rem;
  --spacing-4: 1rem;
  --radius-card: 0.5rem;
  --radius-btn: 0.375rem;
  --shadow-soft: 0 1px 2px 0 rgba(0,0,0,0.05);
  --z-navbar: 10;
  --z-modal: 100;
}
```

### Design Token Persistence
- Master tokens stored in `design-system/<project-slug>/tokens.json` (or `.css` via `--tokens css`)
- Page-specific overrides in `design-system/<project-slug>/pages/<page-name>.md`
- Always read existing `MASTER.md` before regenerating — `--force` requires explicit authorization

---

## 13. Implementation Rules

### Reuse Existing Components
- **Always** check `components/ui/` and `components/admin/` before creating new
- **Never** duplicate button, input, card, table, or form patterns
- **Extract** common patterns into reusable components

### Tailwind CSS v4 Guidelines
- **Use** semantic class names (`rounded-card`, `shadow-soft`, `text-navy-900`)
- **Avoid** raw hex values in component files (define in design system, reference via CSS vars or Tailwind config)
- **Use** `cn()` utility for conditional class merging
- **Prefix** variant classes with component name to avoid conflicts

### TypeScript Strict Mode
- **Never** use `any` type (project uses `strict: true`)
- **Always** define interfaces for props, state, context values
- **Use** brand-specific types from `lib/admin.ts` and `services/healthcare/`

### Performance Budgets
- **Core Web Vitals targets**:
  - LCP (Largest Contentful Paint): < 2.5s
  - CLS (Cumulative Layout Shift): < 0.1
  - INP (Interaction to Next Paint): < 200ms
- **Image optimization**: WebP/AVIF formats, `unoptimized: true` for static export, `aspect-ratio` components
- **Bundle size**: Monitor `next build` output, code-split heavy components

### SEO Metadata Standards
- **Title**: `< 60 characters`, primary keyword front-loaded
- **Description**: `< 160 characters`, action-oriented, includes brand
- **Open Graph**: `og:title`, `og:description`, `og:image`, `og:url`
- **Twitter Cards**: `summary_large_image` format
- **JSON-LD**: Organization, Website, and relevant schema types
- **No duplicate meta tags**: Consolidate `description`, `keywords` across pages

---

## 14. Before-Delivery Checklist

### Visual Design
- [ ] Color contrast 4.5:1 minimum for normal text, 3:1 for UI components
- [ ] Focus visible on all interactive elements
- [ ] Touch targets ≥ 44×44px with 8px spacing
- [ ] No emoji as icons; all decorative icons have `aria-hidden="true"`
- [ ] Consistent border-radius (rounded-card = 8px, rounded = 6px, rounded-full for avatars)
- [ ] Shadow usage consistent with design system (no arbitrary shadows)
- [ ] Typography scale consistent (base 1rem, heading hierarchy maintained)
- [ ] Images have `alt` text or `role="presentation"`

### Accessibility
- [ ] All forms have visible `<Label>` elements (not placeholder-only)
- [ ] Error messages associated with fields via `aria-describedby`
- [ ] `aria-invalid="true"` on invalid form fields
- [ ] Live regions for toast/notification messages
- [ ] Skip links for admin panels and long pages
- [ ] `prefers-reduced-motion` respect throughout
- [ ] Color is not the only means of conveying information (status, errors, required markers)

### Performance
- [ ] Images in WebP/AVIF format with fallback
- [ ] `loading="lazy"` on below-the-fold images
- [ ] No inline styles blocking critical path
- [ ] `next/build` completes without errors
- [ ] No console errors in production build

### Functionality
- [ ] All API endpoints returning expected shapes
- [ ] Form submission flows end-to-end verified
- [ ] Authentication flows (login/logout) working
- [ ] No 404s or broken links within the application
- [ ] Responsive breakpoints tested at sm/md/lg/xl

### Cross-Browser
- [ ] Tested in Chrome, Firefox, Safari (latest versions)
- [ ] No CSS grid/flexbox bugs
- [ ] Fallbacks for any unsupported features

### Documentation
- [ ] Design system `MASTER.md` reviewed and updated
- [ ] Component props documented where new components created
- [ ] Git branch `feature/ui-ux-admin-enhancement` has clear commit history
- [ ] No secret credentials or tokens in code or commit messages

### Final Review
- [ ] **Full manual testing** in real browser (not just headless)
- [ ] **Before screenshots** captured of key pages (before state)
- [ ] **After screenshots** captured after improvements
- [ ] **QA sign-off** on functionality, design, accessibility
- [ ] **Production build** `npm run build` passes completely
- [ ] **No unresolved blockers** marked for user approval

---
*This design system is a living document. Update as components evolve, but maintain backward compatibility where possible. All changes should preserve existing functionality, data, and user flows.*