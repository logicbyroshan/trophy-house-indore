# TROPHY HOUSE INDORE — CENTRALIZED DESIGN SYSTEM

**Design Direction:** `MODERN LUXURY × MINIMALISM × METALLIC GOLD`  
**Brand Heritage:** Trophy House Indore — *"A Mark of Quality Awards"*  
**Token Sources:** `src/styles/globals.css` (CSS Custom Properties) + `tailwind.config.ts` (Tailwind Theme Mapping)  
**Component Foundation:** `src/components/ui/` (22+ Standardized Accessible Primitives)  

---

## 1. Design Philosophy & Visual Rules

1. **Restraint Over Ornamentation:** Controlled whitespace, 1px architectural hairlines, soft museum-grade product plinths, and crisp typographic contrast establish prestige without clutter.
2. **Heritage Recognition Preserved:** Retains the official crest (`/logo.png`), crimson wordmark (`TROPHY HOUSE` rendered in crisp `Plus Jakarta Sans`), `Playfair Display` italic tagline (*"A Mark of Quality Awards"*), `Playfair Display` editorial display serif, and `Plus Jakarta Sans` geometric UI sans-serif.
3. **Selective Metallic Gold Signature:** Champagne, warm foil, and antique gold gradients are reserved for high-intent primary CTAs, active navigation underlines, `1px` architectural hairlines, spotlight accents, selected headings, and premium badges—never overwhelming full-page backgrounds.
4. **Intentional Dual Themes:** Both **Light** (Warm Alabaster & Porcelain) and **Dark** (Obsidian Navy & Luminous Champagne) themes are calibrated independently to guarantee WCAG 2.2 AA contrast (≥ 4.5:1 body copy, ≥ 3:1 large text and interactive borders).

---

## 2. Colour Token System

### 2.1 Light Theme (`:root`)

| Category | CSS Token | Tailwind Class | Value | Role / Contrast |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas** | `--c-bg` | `bg-bg` | `#FAF7F2` | Primary page canvas (warm alabaster) |
| **Canvas Alt** | `--c-bg-alt` | `bg-bg-alt` | `#F2ECE1` | Alternating editorial band |
| **Surface** | `--c-surface` | `bg-surface` | `#FFFFFF` | Cards, inputs, modals, dropdowns |
| **Surface 2** | `--c-surface-2` | `bg-surface-2` | `#F7F3EB` | Elevated nested panels, subtle hovers |
| **Plinth** | `--c-plinth` | `bg-plinth` | `#EFE9DC` | Museum plinth radial center for trophies |
| **Primary Text** | `--c-text` | `text-text` | `#131A26` | Headings & primary copy (16.5:1 on bg) |
| **Secondary Text** | `--c-text-muted` | `text-muted` | `#475060` | Body descriptions & nav links (7.6:1) |
| **Muted Text** | `--c-text-subtle` | `text-subtle` | `#5E6674` | Captions, model numbers, meta (5.5:1) |
| **Border** | `--c-line` | `border-line` | `#E2DACB` | Primary architectural borders |
| **Divider Soft** | `--c-line-soft` | `border-line-soft` | `#EDE7DC` | Hairline internal card dividers |
| **Gold Border** | `--c-line-gold` | `border-line-gold` | `#D4BC8B` | Hover & champagne accent border |
| **Interactive Hover** | `--c-hover` | `bg-hover` | `#F3EDE2` | Tactile light hover surface |
| **Interactive Active** | `--c-active` | `bg-active` | `#EBE3D4` | Pressed surface feedback |
| **Disabled Surface** | `--c-disabled-bg` | `bg-disabled-bg` | `#EDE8DF` | Disabled control background |
| **Disabled Text** | `--c-disabled-text` | `text-disabled-text` | `#8C929D` | Disabled control foreground |
| **Focus Ring** | `--c-focus-ring` | `ring-gold` | `#C99B3E` | Accessible keyboard focus ring |
| **Ink Band** | `--c-ink` / `--c-ink-2` | `bg-ink` / `bg-ink-2` | `#0D192B` / `#162640` | Hero, promotional banners, footer |
| **On-Ink Text** | `--c-on-ink` / `-muted` / `-subtle` | `text-on-ink*` | `#F8F5EE` / `#C8C2B6` / `#9E988C` | High-contrast text on dark ink bands |
| **Brand Heritage** | `--c-brand-red` | `text-brand-red` | `#C41411` | Iconic Trophy House wordmark |
| **Gold Accent** | `--c-gold` / `--c-gold-strong` | `text-gold` / `text-gold-strong` | `#C99B3E` / `#855A18` | Graphic gold / AA-compliant text gold (5.4:1) |
| **Gold Highlights** | `--c-gold-bright` / `-champagne` | `text-gold-bright` | `#E6C67A` / `#F3DFAB` | Highlights & gradient stops |
| **Gold Wash** | `--c-gold-tint` | `bg-gold-tint` | `#F8EFE0` | Soft champagne tint for icons & badges |
| **WhatsApp CTA** | `--c-whatsapp` / `-hover` | `bg-whatsapp` | `#1B8746` / `#15733A` | Conversion emerald (4.65:1 w/ white) |

### 2.2 Dark Theme (`[data-theme="dark"]`)

| Category | CSS Token | Value | Role / Contrast |
| :--- | :--- | :--- | :--- |
| **Canvas** | `--c-bg` / `--c-bg-alt` | `#080E18` / `#0D1524` | Obsidian navy & velvet slate |
| **Surface** | `--c-surface` / `--c-surface-2` | `#121C2E` / `#18243A` | Elevated dark surfaces |
| **Plinth** | `--c-plinth` | `#1E2C45` | Studio plinth center with subtle champagne aura |
| **Text** | `--c-text` / `-muted` / `-subtle` | `#F5F2EB` / `#BDB7AC` / `#948F85` | 17.1:1 / 9.6:1 / 5.9:1 on obsidian |
| **Borders** | `--c-line` / `-soft` / `-gold` | `#253247` / `#1B2638` / `#5C4823` | Architectural dark dividers & antique gold edge |
| **Gold Accent** | `--c-gold` / `--c-gold-strong` | `#DDB65E` / `#EAC878` | Luminous champagne gold (11.4:1 on obsidian) |
| **Gold Wash** | `--c-gold-tint` | `#261D0D` | Deep warm amber badge wash |
| **Brand Heritage** | `--c-brand-red` | `#FF6B65` | High-contrast heritage crimson for dark surfaces |

### 2.3 Semantic Status Palette (Light / Dark)

| Status | Foreground (`--c-*`) | Surface Tint (`--c-*-bg`) | Border (`--c-*-border`) |
| :--- | :--- | :--- | :--- |
| **Success** | `#157347` / `#4ADE80` | `#EBF7F0` / `#0C2618` | `#B6DFC8` / `#1E5235` |
| **Warning** | `#92540A` / `#FBBF24` | `#FEF6E7` / `#2A1F0A` | `#EFD39C` / `#5C4213` |
| **Error** | `#B42318` / `#F87171` (Solid: `#B42318` / `#C92A2A`) | `#FEF2F2` / `#2C1012` | `#F5C2C0` / `#632226` |
| **Info** | `#1D4E89` / `#60A5FA` | `#EEF5FC` / `#0E1E36` | `#BFD6F0` / `#1E3F6E` |

---

## 3. Metallic Gold Gradient Family

Centralized in `src/styles/globals.css` so no component hardcodes ad-hoc gold stops:

| Token | Utility Class | Character & Intended Usage |
| :--- | :--- | :--- |
| `--grad-gold-foil` | `.bg-gold-foil` | Warm brushed metallic gold for primary luxury CTAs, active tabs, and progress bars |
| `--grad-gold-foil-hover` | `.bg-gold-foil:hover` | Brighter champagne lift on hover |
| `--grad-gold-champagne` | `.bg-gold-champagne` | Pale champagne gleam for subtle decorative highlights |
| `--grad-gold-antique` | `.bg-gold-antique` | Deep burnished bronze-gold for dark metallic accents |
| `--grad-gold-highlight` | `var(--grad-gold-highlight)` | Soft specular top edge highlight |
| `--grad-gold-shadow` | `var(--grad-gold-shadow)` | Subtle warm lower depth shading |
| `--grad-gold-text` | `.text-gradient-gold` | Luminous champagne display text on ink bands |
| `--grad-gold-text-light` | `.text-gradient-gold-surface` | Burnished gold display text readable on alabaster light surfaces |
| `--grad-gold-hairline` | `.hairline-gold` | Ultra-fine `1px` fading gold divider across section boundaries |

---

## 4. Typography System

Loaded cleanly via `next/font/google` (`Playfair Display` + `Plus Jakarta Sans`) with zero legacy `@font-face` overhead:

| Role | Utility Class | Font | Fluid Size | Line Height | Tracking | Weight |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display / Hero H1** | `text-display-2xl` | Playfair Display | `clamp(2.25rem, 1.45rem + 2.6vw, 3.75rem)` | `1.08` | `-0.015em` | 600 |
| **Section H2** | `text-display-xl` | Playfair Display | `clamp(1.625rem, 1.3rem + 1.15vw, 2.375rem)` | `1.14` | `-0.012em` | 600 |
| **Sub-Display H3** | `text-display-lg` | Playfair Display | `clamp(1.25rem, 1.12rem + 0.45vw, 1.5rem)` | `1.24` | `-0.008em` | 600 |
| **Card Title H4** | `text-heading-4` | Playfair Display | `clamp(1.125rem, 1.05rem + 0.35vw, 1.25rem)` | `1.30` | `-0.005em` | 600 |
| **Subhead H5** | `text-heading-5` | Plus Jakarta Sans | `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)` | `1.35` | `-0.005em` | 600 |
| **Label Heading H6** | `text-heading-6` | Plus Jakarta Sans | `clamp(0.875rem, 0.85rem + 0.15vw, 0.9375rem)` | `1.40` | `0.02em` | 600 |
| **Body Large** | `text-body-lg` | Plus Jakarta Sans | `clamp(1rem, 0.96rem + 0.18vw, 1.0625rem)` | `1.65` | `0` | 400 |
| **Body Regular** | `text-body` | Plus Jakarta Sans | `clamp(0.875rem, 0.85rem + 0.12vw, 0.9375rem)` | `1.60` | `0` | 400 |
| **Caption / Meta** | `text-caption` | Plus Jakarta Sans | `clamp(0.75rem, 0.73rem + 0.1vw, 0.8125rem)` | `1.45` | `0.01em` | 500 |
| **Eyebrow / Kicker** | `.eyebrow` | Plus Jakarta Sans | `var(--text-xs)` | `1.20` | `0.22em` | 600 (Uppercase) |
| **Product Pricing** | `text-price nums` | Plus Jakarta Sans | `clamp(1.0625rem, 1rem + 0.25vw, 1.25rem)` | `1.20` | `0` | 600 (Tabular) |
| **Promotional Accent** | `text-promo` | Playfair Display | `clamp(1.375rem, 1.15rem + 0.9vw, 2rem)` | `1.15` | `-0.015em` | 600 |
| **Brand Tagline** | `.logo-tagline` | Playfair Display | `0.72rem` | `1.00` | `0.02em` | 500 Italic |

---

## 5. Spacing, Containers, Geometry & Z-Index

- **4px Base Scale:** `--space-1` (4px) through `--space-24` (96px).
- **Container Widths:** `sm` (`42rem`), `md` (`56rem`), `lg` (`68rem`), `shell` (`78rem` / 1248px). Standard horizontal padding: `px-4 sm:px-6 lg:px-8`.
- **Section Vertical Rhythm:** `compact` (`py-8 md:py-10`), `default` (`py-14 md:py-20 lg:py-24`), `spacious` (`py-16 md:py-24 lg:py-28`).
- **Control Heights:** `sm`: `36px` (`h-9`) · `md`: `44px` (`h-11`, WCAG touch target) · `lg`: `52px` (`h-[52px]`).
- **Border Radii:** `sm`: `8px`, `md`: `12px`, `lg`: `16px`, `xl`: `24px`, `pill`: `9999px`.
- **Shadows:** `shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-gold` (automatically adapted for Dark Mode depth).
- **Z-Index Convention:** `sticky: 30`, `bottom-bar: 40`, `header: 50`, `dropdown: 55`, `drawer: 60`, `modal: 70`, `tooltip: 75`, `toast: 80`.
- **Motion Curve:** `--ease: cubic-bezier(0.22, 1, 0.36, 1)` with `@media (prefers-reduced-motion: reduce)` safeguard.

---

## 6. Light & Dark Theme Architecture

1. **Zero-Flash Hydration:** Inline `<script>` inside `<head>` in `src/app/layout.tsx` inspects `localStorage.getItem("th-theme")` before first paint; if unset, detects `window.matchMedia("(prefers-color-scheme: dark)")` and sets `document.documentElement.dataset.theme`.
2. **Runtime Toggle & System Sync:** `src/components/ThemeToggle.tsx` toggles `data-theme`, persists explicit choices to `localStorage["th-theme"]`, and listens to system preference changes when no manual override is saved.
3. **Component Compatibility:** Every UI primitive in `src/components/ui/` reads exclusively from semantic CSS variables—zero hardcoded hex values inside component markup.

---

## 7. Accessibility Standards (WCAG 2.2 AA)

- **Keyboard Focus:** Every interactive primitive enforces `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg`.
- **ARIA & Roles:** Full WAI-ARIA compliance for `Tabs` (`tablist`/`tab`/`tabpanel` + arrow keys), `Dropdown` (`menu`/`menuitem` + Escape), `Modal` (`dialog`/`aria-modal` + Escape + body scroll lock), `Accordion` (`aria-expanded`/`aria-controls`/`region`), `Toast` (`aria-live="polite"`), and `Breadcrumb` (`BreadcrumbList` JSON-LD).
- **Contrast:** All body, caption, gold text, destructive, and WhatsApp emerald combinations verified ≥ 4.5:1 in both themes.
