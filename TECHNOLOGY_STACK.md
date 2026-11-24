# TECHNOLOGY STACK & ARCHITECTURE SPECIFICATION

**Project:** Trophy House Indore — Faithful Reconstruction & Engineering Upgrade  
**Repository Working Directory:** `e:\E\Trophy House`  
**Production Site Analyzed:** https://trophyhouseindore.com/  

---

## 1. Stack Identification & Parity Principles

Following the strict project rules, the reconstruction preserves 100% of the original technology stack, framework choices, styling methodologies, component contracts, asset pipelines, and external integrations.

```
+---------------------------------------------------------------------------------+
|                                 APPLICATION STACK                                |
+---------------------------------------------------------------------------------+
| Framework:       Next.js 16 (App Router, Turbopack, React Server Components)    |
| Core Library:    React 19.3.0 / React DOM 19.3.0                                |
| Styling:         Tailwind CSS v3 + Modern CSS Variables (Light & Dark Themes)   |
| Asset Storage:   ImageKit.io Media CDN (ik.imagekit.io/trophyhouseindore)      |
| Fonts:           Fraunces (Display serif), Manrope (Body sans), Shree Lipi 0332 |
| Build Tool:      Turbopack / Next.js CLI                                        |
| Runtime / Node:  Node.js v24.14.0 LTS / npm 11.9.0                               |
| Analytics:       Google Analytics 4 (Measurement ID: G-ZSVZ9KB868)              |
| SEO / Meta:      Next.js Metadata API + Schema.org JSON-LD (LocalBusiness, etc)|
+---------------------------------------------------------------------------------+
```

---

## 2. Detailed Technical Inventory

### 2.1 Core Runtime & Framework
- **Runtime:** Node.js `>= 18.18.0` (Production environment running Node.js v24 LTS)
- **Framework:** `next` (v16.2.11 / Next.js App Router)
  - Turbopack enabled for ultra-fast incremental compilation.
  - Static generation (`output: 'export'` or standard hybrid SSR/SSG with ISR).
  - Trailing slash configuration: `trailingSlash: true` (preserved from live production URL convention where all paths terminate with `/`).
- **UI Library:** `react` & `react-dom` (v19.3.0)

### 2.2 Styling & Design System
- **CSS Architecture:** Tailwind CSS with comprehensive custom configuration.
- **Design Tokens & Theme Variables:**
  - Light theme root variables:
    - `--c-bg: #faf7f1`
    - `--c-bg-alt: #f4f0e7`
    - `--c-surface: #ffffff`
    - `--c-surface-2: #fbf8f4`
    - `--c-plinth: #f6f2ea`
    - `--c-line: #dfd9d0`
    - `--c-line-soft: #ece8e0`
    - `--c-line-gold: #decdac`
    - `--c-text: #1a202e`
    - `--c-text-muted: #565c68`
    - `--c-text-subtle: #7c828c`
    - `--c-ink: #11213a`
    - `--c-ink-2: #1f324f`
    - `--c-ink-deep: #061226`
    - `--c-on-ink: #f8f5ef`
    - `--c-on-ink-muted: #c7c2b9`
    - `--c-on-ink-subtle: #9e998f`
    - `--c-brand-red: #c41411`
    - `--c-gold: #d0a44e`
    - `--c-gold-strong: #a77732`
    - `--c-gold-bright: #e5c577`
    - `--c-gold-tint: #f9efd9`
    - `--c-whatsapp: #48c665`
    - `--c-whatsapp-ink: #093e1b`
  - Dark theme variables (`[data-theme="dark"]`):
    - `--c-bg: #0a111d`
    - `--c-bg-alt: #0f1826`
    - `--c-surface: #141d2b`
    - `--c-surface-2: #1a2433`
    - `--c-plinth: #1c2636`
    - `--c-line: #2d3746`
    - `--c-line-soft: #232c39`
    - `--c-line-gold: #5d4a29`
    - `--c-text: #f3f0e9`
    - `--c-text-muted: #bab5ac`
    - `--c-text-subtle: #928d83`
    - `--c-ink: #050b16`
    - `--c-on-ink: #f6f3ed`
    - `--c-gold: #ddb763`
    - `--c-gold-strong: #e9c673`
    - `--c-gold-bright: #f1d78f`
    - `--c-gold-tint: #36280e`
    - `--c-whatsapp: #5fd276`
  - Radii: `--r-sm: 6px`, `--r-md: 10px`, `--r-lg: 16px`, `--r-xl: 22px`
  - Animation curves: `--ease: cubic-bezier(.22, 1, .36, 1)`, `--dur: 0.32s`

### 2.3 Typography Configuration
1. **Fraunces:** Google Variable Serif font loaded via `next/font/google` for headings (`font-display`).
2. **Manrope:** Google Sans-serif variable font loaded via `next/font/google` for clean UI body text (`font-body`).
3. **Shree Lipi 0332:** Custom local brand font (`/fonts/shree-eng-0332.woff2` and `/fonts/shree-eng-0332.woff`) used exclusively for the brand logo tagline "A Mark of Quality Awards".

### 2.4 Product Media & CDN Pipeline
- **Storage Endpoint:** ImageKit CDN (`https://ik.imagekit.io/trophyhouseindore/products/`)
- **Query Transformations:**
  - Auto format conversion: `tr=f-auto` (serves modern WebP / AVIF based on browser `Accept` headers)
  - Responsive widths: `w-360`, `w-400`, `w-480`, `w-800`, `w-1000`, `w-1200`
  - Quality targets: `q-80` for catalogue listings, `q-85` for single product spotlight and Open Graph banners.
- **Image Protection:** Context menu disabled (`onContextMenu: e => e.preventDefault()`), drag disabled (`draggable: false`), and transparent overlay mask.

### 2.5 Component & Directory Architecture
```
e:\E\Trophy House
├── public/
│   ├── logo.png               # Official 200x200 logo
│   ├── icon.png               # 192x192 favicon / app icon
│   ├── apple-icon.png         # 180x180 Apple touch icon
│   ├── favicon.ico            # 32x32 multi-res favicon
│   ├── robots.txt             # Verified search crawler policy
│   ├── sitemap.xml            # 534 canonical XML sitemap
│   └── fonts/
│       ├── shree-eng-0332.woff2
│       └── shree-eng-0332.woff
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with fonts, GA4, Theme script, Header, Footer, MobileNav
│   │   ├── page.tsx           # Homepage (Hero, Stats, Categories, Bestsellers, Bulk banner, Featured, Showrooms)
│   │   ├── not-found.tsx      # Branded 404 page ("This page has left the podium")
│   │   ├── search/
│   │   │   └── page.tsx       # Live client-side search across 526 products
│   │   ├── bulk-corporate-orders/
│   │   │   └── page.tsx       # Corporate & bulk enquiry landing page
│   │   └── [category]/
│   │       ├── page.tsx       # Category listing page (filter, sort, search, load more)
│   │       └── [productSlug]/
│   │           └── page.tsx   # Product detail page (image spotlight, sizes, price band, WhatsApp CTA)
│   ├── components/
│   │   ├── Header.tsx         # Sticky header, top utility bar, mobile drawer, search trigger
│   │   ├── Footer.tsx         # Brand footer with showrooms, categories, contact links
│   │   ├── MobileBottomBar.tsx# Sticky bottom bar for mobile viewports
│   │   ├── CategoryGrid.tsx   # Filterable & sortable product grid with Load More
│   │   ├── ProductCard.tsx    # Plinth card with badge labels, responsive image, price band
│   │   ├── PriceBand.tsx      # 4-tier rupee indicator with accessible screen-reader tags
│   │   ├── SearchClient.tsx   # Instant scoring search with category filter tabs
│   │   ├── ThemeToggle.tsx    # Light/Dark mode switcher with localStorage sync
│   │   ├── ProtectedImage.tsx # Image component with anti-scrape and drag protections
│   │   ├── Breadcrumbs.tsx    # Accessible breadcrumb trail with BreadcrumbList JSON-LD
│   │   └── Icons.tsx          # Clean SVG icons (WhatsApp, Phone, Search, Menu, Close, Sun, Moon, etc.)
│   ├── data/
│   │   ├── products.json      # Complete 526-product verified dataset
│   │   ├── categories.ts      # 6 core categories with descriptions, slugs, and counts
│   │   └── siteConfig.ts      # Showrooms, factory, phones, email, ImageKit URL, WhatsApp helpers
│   └── styles/
│       └── globals.css        # Tailwind directives + theme tokens + plinth gradients + keyframes
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---

## 3. Technology Stack Preservation Guarantee

1. No migration away from Next.js App Router.
2. No replacement of Tailwind CSS with generic CSS-in-JS or other frameworks.
3. No substitution of ImageKit CDN with mock placeholders or AI imagery.
4. Exact preservation of all 526 product records, slugs, and identifiers.
5. Exact preservation of all telephone numbers, showroom addresses, and email channels.
