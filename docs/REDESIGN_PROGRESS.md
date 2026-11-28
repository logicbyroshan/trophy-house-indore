# TROPHY HOUSE INDORE — REDESIGN PROGRESS TRACKER

**Current Status:** **Phase 9 (Independent Acceptance Audit) Complete — APPROVED WITH LIMITATIONS**  
**Design Direction:** `MODERN LUXURY × TROPHY HOUSE × METALLIC GOLD`

---

## Phase Completion Summary

| Phase | Milestone | Status | Summary |
| :---: | :--- | :---: | :--- |
| **Phase 1** | Repository Discovery, Faithful Reconstruction & Technical Audit | **DONE** | All 526 products, 537 static routes, security headers, SEO schemas, and baseline Lighthouse audits verified |
| **Phase 2** | Complete Premium Design System & 24-Component Foundation | **DONE** | Centralized tokens (`globals.css` + `tailwind.config.ts`), semantic palette, metallic gold gradient family, dual themes, all 24 UI primitives (`src/components/ui/`), `DESIGN_SYSTEM.md`, `COMPONENT_CATALOG.md` |
| **Phase 3** | Complete Premium Homepage Redesign | **DONE** | Editorial Hero with Model 6009 museum pedestal, 4-column architectural differentiators bar, 6 museum `CategoryCard`s, Best Sellers, Bulk & Corporate Atelier banner, Featured Pieces, 3 Indore Showrooms + Factory strip; verified across 320px–1920px in Light & Dark themes |
| **Phase 4** | Complete Inner Page & Product Experience Redesign | **DONE** | All 6 Category pages, 526 Product Detail pages, Full Catalogue Search, Bulk & Corporate Orders, and System states (`404`, `error`, `loading`) redesigned and verified across 9 viewports (`320px`–`1920px`), Light & Dark themes, functional regression tests, and Desktop/Mobile Lighthouse audits |
| **Phase 5** | Responsive Engineering & Cross-Device Perfection | **DONE** | Audited 14 representative routes across 24 viewports (`320px`–`2560px`, intermediate widths, mobile landscape `667×375` & `844×390`, short laptop `1280×600`, `200%` zoom `720×450`); fixed 9 responsive, touch, sticky-offset, modal-landscape, and clipping defects via shared tokens & components; verified `0` overflows, `0` sticky mismatches, `0` clipped elements, `0` small touch targets |
| **Phase 6** | Complete Functionality, Interaction & Regression Audit | **DONE** | Inventoried **881** interactive elements across 12 core routes, verified **172/172** unique internal URLs (`200 OK`) & **14/14** external links; discovered & fixed 3 real bugs (tablet dual `ThemeToggle` desync, missing ImageKit CDN outage fallback, React duplicate-key collision on 3 shared-model pairs `#3089/#3090/#6065`); added repeatable Node unit (`6/6` pass) & Playwright E2E regression (`25/25` pass) test suites |
| **Phase 7** | Extreme Visual QA, Design Consistency & Pixel-Level Refinement | **DONE** | Audited computed-style telemetry across all 12 visual routes (`0px` container drift across `78` `.max-w-shell` blocks) and inspected 21 Light/Dark + interactive state screenshots; fixed 4 root-level visual defects (`tailwind.config.ts` `color-mix()` alpha token support + micro-opacities, WebKit double-`×` search cancel button, opaque `ProductGallery` floating pills, `3px` `PriceBand` card-height drift, and `Toast` deduplication); re-verified `0px` card variance (`489px`), `6/6` unit tests, `25/25` E2E tests, and clean 537-route build |
| **Phase 8** | Final Performance, Lighthouse, SEO, Accessibility & Production Readiness Audit | **DONE** | Multi-run Desktop & Mobile Lighthouse audits (`98.5–100` Desktop, `92.3–99.5` Mobile, `100` A11y & BP across all routes, `0.000` CLS); added ImageKit `preconnect`, LCP `fetchPriority="high"`, removed below-fold Homepage card `priority`, stripped `X-Powered-By`, cleaned unverified JSON-LD opening hours & synthetic prices; `0` npm audit vulnerabilities; documented in `FINAL_AUDIT_REPORT.md` |
| **Phase 9** | Independent Acceptance Audit & Final Sign-Off | **DONE** | Reconciled Phase 1–8 doc discrepancies, verified **535 / 535** active routes live (`200 OK`) + `537` HTML build outputs + `534/534` sitemap URLs; fixed unverified `InStock` schema claim and `ProductGallery` mobile `sizes`; ran fresh unit (`6/6`), E2E (`25/25`), screenshot (`14` captures), and Lighthouse checks; signed off as **APPROVED WITH LIMITATIONS** (`INDEPENDENT_ACCEPTANCE_REPORT.md`, `VERIFIED_METRICS.md`, `OUTSTANDING_ISSUES.md`) |

---

## Complete Route Inventory (537 Static / SSG Routes Discovered)

> Discovered strictly from `src/app/` — no invented routes (`/cart`, `/checkout`, `/account`, `/about`, `/blog`, `/policy` do not exist in Trophy House Indore's enquiry-first catalogue model).

| Route Pattern | Static Count | Original Purpose | Existing Functionality Preserved | Redesign Status | Theme Validation (Light & Dark) | Responsive Validation (`320px`–`1920px`) |
| :--- | :---: | :--- | :--- | :---: | :---: | :---: |
| `/` | 1 | Brand Homepage & Showroom Discovery | Hero showcase, 6 categories, Best Sellers, Featured pieces, Bulk CTA, 3 Indore showrooms + Sanwer Rd factory, JSON-LD (`Organization`, `WebSite`, `LocalBusiness`) | **DONE (Phase 3)** | **PASS** | **PASS** (0 overflow) |
| `/[category]/` (`/wood-trophies/`, `/acrylic-trophies/`, `/abs-trophies/`, `/metal-trophies/`, `/medals/`, `/badges/`) | 6 | Product Listing & Category Collections | Static SSG (`generateStaticParams`), breadcrumbs, search-in-category, sort, tag filters, load-more pagination, sibling category links, CollectionPage metadata | **DONE (Phase 4)** | **PASS** | **PASS** (9/9 widths, 0 overflow) |
| `/[category]/[productSlug]/` (e.g. `/wood-trophies/3003-white-black-board-bg-star/`, `/medals/7022/`) | 526 | Individual Product Detail & Enquiry Conversion | Static SSG (`generateStaticParams`), ProtectedImage, size selection, indicative price band, WhatsApp/Phone/Copy/Share, Product JSON-LD, related designs | **DONE (Phase 4)** | **PASS** | **PASS** (9/9 widths, 0 overflow) |
| `/search/` | 1 | Full Catalogue Search (`526` designs) | Static prerendered HTML, `?q=` mount-time hydration, live keyword/model matching, category filter rail, sort, load-more pagination, empty state, `robots.txt` disallow | **DONE (Phase 4)** | **PASS** | **PASS** (9/9 widths, 0 overflow) |
| `/bulk-corporate-orders/` | 1 | Institutional & Corporate Bulk Enquiry Landing | Executive hero, manufacturing pillars, 4 event categories, 4-step workflow, interactive multi-step Bulk Quote Builder (WhatsApp/Phone/Copy), FAQ accordion | **DONE (Phase 4)** | **PASS** | **PASS** (9/9 widths, 0 overflow) |
| `/_not-found` (`src/app/not-found.tsx`) | 1 | Branded 404 Error Recovery | HTTP `404` status, recovery CTAs (Home, Search 526 designs, WhatsApp), all 6 category quick links | **DONE (Phase 4)** | **PASS** | **PASS** (9/9 widths, 0 overflow) |
| Runtime Error Boundary (`src/app/error.tsx`) | — | Client Runtime Recovery View | Reset trigger (`reset()`), Home link, WhatsApp Desk fallback | **DONE (Phase 4)** | **PASS** (Design tokens) | **PASS** |
| Route Loading State (`src/app/loading.tsx`) | — | Transition Skeleton Screen | Header & 8-card `CatalogueGridSkeleton` shimmer | **DONE (Phase 4)** | **PASS** (Design tokens) | **PASS** |
| Metadata Routes (`sitemap.ts`, `robots.ts`) | 2 | SEO Sitemap & Crawler Rules | 535 canonical URLs in `sitemap.xml`; `/search/` disallowed in `robots.txt` | **Preserved** | N/A (XML/TXT) | N/A |

---

## Phase 4 Inner Page Improvements Summary

1. **Category Listing Pages (`src/app/[category]/page.tsx`, `src/components/CategoryGrid.tsx`):**
   - Editorial Category Showcase header with subtle champagne radial glow, verified design count `Badge`, `Heading`, and **Featured Specimen pedestal card** dynamically resolved from `products.json`.
   - Sticky frosted discovery toolbar adding **Price Range** filtering (`All ranges`, `₹ Entry` – `₹₹₹₹ Premium`, automatically hidden on `Medals` and `Badges` where `priceBand` is `null`), keyword search, sort, tag `FilterPills`, active filter `Reset`, `EmptyState`, and gold progress `Pagination`.
   - Sibling award family discovery footer strip (`Explore other families`).
2. **Product Detail Experience (`src/app/[category]/[productSlug]/page.tsx`, `src/components/ProductGallery.tsx`, `src/components/ProductActions.tsx`):**
   - Museum spotlight plinth with concentric champagne rings, subtle gold floor shelf hairline, `premium` Popular badge, and high-resolution lightbox `Modal` featuring an interactive **`1× / 1.45×` detail zoom toggle**.
   - Interactive **Size pills** + optional **Approximate Quantity tier selector** (`1–10 pcs`, `10–50 pcs`, `50–200 pcs`, `200+ pcs`) that dynamically update the WhatsApp CTA label and pre-filled enquiry text, alongside `Call`, `Copy #`, and `Share` actions wired to `useToast`.
   - Structured **Specifications `<dl>` card** populated exclusively from verified product metadata, 3 craft assurance cards, expandable `Accordion`, and 4 adjacent same-category related designs in a symmetrical 2×2 (mobile/tablet) / 4×1 (desktop) grid.
   - Contextual price helper copy (`Indicative range` when `priceBand` exists vs `Exact rate quoted on enquiry` for Medals/Badges).
3. **Full Catalogue Search (`src/app/search/page.tsx`, `src/components/SearchClient.tsx`):**
   - Editorial header with `526 designs · 6 families` badge and `/` keyboard shortcut hint.
   - Elevated search omnibox with **Price Range** filter, **Sort** selector, popular search chips, category `FilterPills`, live `aria-live="polite"` query summary, URL `?q=` `replaceState` sync (without breaking static HTML prerendering), `/` focus shortcut, screen-reader `<h2>` for strict heading hierarchy, and `EmptyState` with WhatsApp fallback.
4. **Bulk & Corporate Orders (`src/app/bulk-corporate-orders/page.tsx`, `src/components/BulkEnquiryBuilder.tsx`):**
   - Architectural `ink-band` hero with champagne-rimmed translucent `Factory direct · Sanwer Road` badge, 3 verified operational pillars, 4 event type cards, 4-step workflow timeline, interactive Quick Quote Builder with live message preview, and factual FAQs grounded strictly in in-house Sanwer Road operations (zero invented MOQ or turnaround-day claims), plus direct `Email Desk` & WhatsApp CTAs.
5. **System Pages (`src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/loading.tsx`):**
   - Unified `Container`, `Heading`, `Divider`, `Skeleton`, and `Button` primitives across 404, error, and loading views; added design counts to 404 category recovery pills.

---

## Phase 4 Verification & QA Results

- **TypeScript & Production Build:** `npx tsc --noEmit` (0 errors) + `npm run build` compiled in `1.09s` and prerendered **537 / 537** static routes cleanly.
- **Responsive Overflow Matrix (`9` widths × `6` inner routes = `54` checks):** **54 / 54 PASS** — `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px` — `0` horizontal overflows.
- **Asset & Console Integrity:** **71 / 71** images loaded cleanly across tested inner pages (`0` broken images); **0** JavaScript runtime/page errors; **0** console errors on all 200-OK routes.
- **Visual & Accessibility Defects Caught & Fixed During Phase 4 QA:**
  1. Bulk hero `Factory direct · Sanwer Road` badge had `bg-gold-tint` overriding dark translucent contrast in Light mode → replaced with dedicated ink-band champagne pill.
  2. Medals/Badges Product Detail showed redundant `"Indicative range"` helper next to `"Price on enquiry"` → switched conditionally to `"Exact rate quoted on enquiry · quantity pricing available"`.
  3. Related Products grid (`sm:grid-cols-3`) left 1 orphan card on `768px` tablet → changed to `grid-cols-2 lg:grid-cols-4` for symmetrical 2×2 tablet and 4×1 desktop rows.
  4. Lighthouse flagged heading-order (`h1` → `h3`) on `/search/` → added `<h2 className="sr-only">Catalogue search results</h2>`, bringing Search Accessibility to **100 / 100**.

### Inner-Page Lighthouse Scores (Production Build)

| Page | Viewport | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` (Phase 3) | Desktop | **95** | **100** | **100** | **100** | `0.3s` | `1.5s` | `0ms` | `0.000` |
| `/` (Phase 3) | Mobile | **92** | **100** | **100** | **100** | `0.9s` | `2.8s` | `240ms` | `0.000` |
| `/wood-trophies/` | Desktop | **100** | **100** | **100** | **100** | `0.2s` | `0.7s` | `0ms` | `0.000` |
| `/wood-trophies/` | Mobile | **99** | **100** | **100** | **100** | `0.9s` | `0.9s` | `100ms` | `0.000` |
| `/wood-trophies/3003-white-black-board-bg-star/` | Desktop | **100** | **100** | **100** | **100** | `0.3s` | `0.6s` | `0ms` | `0.000` |
| `/wood-trophies/3003-white-black-board-bg-star/` | Mobile | **96** | **100** | **100** | **100** | `1.2s` | `2.6s` | `90ms` | `0.000` |
| `/bulk-corporate-orders/` | Desktop | **100** | **100** | **100** | **100** | `0.2s` | `0.2s` | `0ms` | `0.000` |
| `/bulk-corporate-orders/` | Mobile | **100** | **100** | **100** | **100** | `0.9s` | `0.9s` | `90ms` | `0.000` |
| `/search/` | Desktop | **100** | **100** | **100** | **69*** | `0.2s` | `0.2s` | `0ms` | `0.000` |
| `/search/` | Mobile | **96** | **100** | **100** | **69*** | `0.9s` | `0.9s` | `240ms` | `0.000` |

*\*`/search/` intentionally scores 69 on SEO because `robots.txt` disallows `/search/` to prevent search-query crawl bloat (preserved from original production configuration).*

---

## Phase 5 — Responsive Engineering & Cross-Device Perfection

### Route-by-Viewport Testing Checklist (14 Routes × 24 Viewports)

- **All 14 Representative Routes Verified:** `/` (Home), `/wood-trophies/`, `/acrylic-trophies/`, `/abs-trophies/`, `/metal-trophies/`, `/medals/`, `/badges/`, `/wood-trophies/3003-white-black-board-bg-star/`, `/metal-trophies/6009-metal-cup-dm/`, `/medals/7022/`, `/badges/8053/`, `/search/`, `/bulk-corporate-orders/`, `/non-existent-route-404/`.
- **All 24 Viewports Audited:**
  - **Mobile:** `320×568`, `360×780`, `375×812`, `390×844`, `414×896`, `430×932`
  - **Intermediate & Tablet:** `500×844`, `600×960`, `640×960`, `768×1024`, `820×1180`, `900×1024`, `960×900`
  - **Laptop:** `1024×768`, `1280×800`, `1366×768`
  - **Desktop & Ultrawide:** `1440×900`, `1600×900`, `1920×1080`, `2560×1440`
  - **Unusual Viewports:** Mobile Landscape (`667×375`, `844×390`), Short-Height Laptop (`1280×600`), 200% Browser Zoom (`720×450`)

### Responsive Defects Discovered & Root-Cause Fixes Applied

1. **`BulkEnquiryBuilder` Right-Edge Clipping at `320px` & `360px`:** Grid tracks expanded to `373px` inside `overflow-hidden` because `whitespace-nowrap` on `fullWidth` `Button` and missing `min-w-0` on grid columns forced horizontal expansion. **Fix:** Removed forced `whitespace-nowrap` on `fullWidth` buttons in `Button.tsx`, added `min-w-0` to both columns and `break-words` to the summary preview in `BulkEnquiryBuilder.tsx`.
2. **Sticky Category Toolbar Overlap (`-9px` to `-17px`) Under `<header>` (`320px`–`960px`):** Hardcoded `top-[6.8rem]` / `md:top-[7.1rem]` slid under the `118px`–`126px` header. **Fix:** Added a `ResizeObserver` in `Header.tsx` syncing `--header-h` on `document.documentElement` (backed by `--header-h: 124px` SSR default in `globals.css`) and updated `CategoryGrid.tsx` to `top-[var(--header-h,124px)] [@media(max-height:500px)]:static`.
3. **Landscape & 200% Zoom Chrome Crowding (`h <= 480px`):** Sticky header (`126px`) + fixed `MobileBottomBar` (`70px`) left only `179px` vertical viewport on `667×375`. **Fix:** Added `[@media(max-height:480px)]:static` to `Header.tsx` and `[@media(max-height:480px)]:hidden` to `MobileBottomBar.tsx`.
4. **Product Lightbox Modal Vertical Crop in Mobile Landscape (`667×375`, `844×390`):** Unconstrained `aspect-square` plinth pushed the `Zoom detail (1.45×)` button to `y=652px`. **Fix:** Updated `Modal.tsx` (`max-h-[92dvh]`, compact mobile padding, `40px` close button) and constrained the lightbox plinth in `ProductGallery.tsx` to `h-[min(30rem,56dvh)] w-[min(100%,30rem,56dvh)]` — now `zoomVisible: true` across all landscape viewports.
5. **Product Action `"Copy #"` Alignment at `1024px` Laptop:** Tight horizontal padding squeezed `Copy #` by `5px` / wrapped to 2 lines. **Fix:** Tuned `Button.tsx` responsive horizontal padding and refined `Copy #` + `Share` row in `ProductActions.tsx` (`gap-2`, `px-2.5 sm:px-3`, `whitespace-nowrap`) so all 3 buttons align at exact `44px` height.
6. **Footer Email Mid-Extension Wrap (`gmail.c` / `om`) at `1024px`:** `break-all` split `.com` mid-word. **Fix:** Switched to `break-words text-[13px] xl:text-sm` with `<wbr />` after `@` in `Footer.tsx`; now renders cleanly on a single line at `1024px`.
7. **Hero 3-Metric Strip Tightness at `320px`:** `"SHOWROOMS"` touched the right viewport margin. **Fix:** Refined `gap-3 sm:gap-5`, `pl-3 sm:pl-4`, and micro-tracking on `src/app/page.tsx`.
8. **Sibling Category Pill Truncation at `320px`:** `grid-cols-2` cut `"Acrylic Trophies"` to `"Acrylic Tro..."`. **Fix:** Changed `src/app/[category]/page.tsx` to `grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`.
9. **Mobile Touch Target Sizes (`< 36px`):** Upgraded mobile horizontal category rail links (`Header.tsx`, `min-h-[36px]`), search quick-term chips (`SearchClient.tsx`, `min-h-[36px]`), Bulk Builder pills (`BulkEnquiryBuilder.tsx`, `min-h-[38px]`), and converted the Bulk Builder engraving toggle into a full-row `min-h-[56px]` accessible `role="switch"` button — reducing small touch targets site-wide from `69+` to **`0`**.

### Phase 5 Final Validation Metrics

- **Horizontal Overflow (`14` routes smoke + `8×24` deep matrix):** **`0` failures**.
- **Sticky Header vs Toolbar Mismatch:** **`0`** (down from `16`).
- **Clipped Elements:** **`0`** (down from `4`).
- **Nav Link Wraps:** **`0`**.
- **Mobile Small Touch Targets (`320px` & `390px`):** **`0`** across all routes.
- **Accessibility Manual & Automated Checks:** First `Tab` hits `Skip to main content` (`6/6` routes), `0/89` missing `alt` attributes, `0/6` unlabeled form controls, exactly `1` `<h1>` per route, `prefers-reduced-motion: reduce` switches `scrollBehavior` to `auto` and disables transitions.
- **Build Validation:** `npx tsc --noEmit` (`0` errors) + `npm run build` compiled in `1.00s` and prerendered **537 / 537** static pages cleanly.

---

## Phase 6 — Complete Functionality, Interaction & Regression Audit

### Application Functionality Inventory & Status

| Feature Area | Scope / Implementation | Status |
| :--- | :--- | :---: |
| Global Navigation & Breadcrumbs | Logo, 6 desktop category links (`aria-current`), Bulk CTA, mobile rail, slide-over drawer (Escape & backdrop close), breadcrumbs, footer links | **Working** |
| Internal & External Links | 172 unique internal URLs (`200 OK`, 0 broken) + 14 external destinations (`wa.me/918085577007`, `tel:`, `mailto:`, Google Maps with `noopener noreferrer`) | **Working** |
| SEO Endpoints & JSON-LD | `sitemap.xml` (`200`, 534 URLs), `robots.txt` (`200`, disallows `/search/`), `LocalBusiness`, `WebSite`, `Product` schemas | **Working** |
| Category Discovery (`/[category]/`) | Live search (name/model), Price Range select (auto-hidden on Medals/Badges), Sort (`curated`/`model`/`price-asc`/`price-desc`), Tag `FilterPills`, `Reset`, `EmptyState`, `Load More` pagination | **Working** |
| Product Detail (`/[category]/[productSlug]/`) | Spotlight gallery, Lightbox `Modal` with `1× / 1.45×` zoom & `Escape`, interactive Size pills, optional Quantity tiers, dynamic WhatsApp enquiry URL, `Call`, `Copy #` clipboard + toast, `Share` + clipboard fallback, `Accordion`, 4 sibling related products | **Working** |
| Full Catalogue Search (`/search/`) | Static prerendered HTML, `?q=` URL hydration & `replaceState` sync, `/` keyboard focus shortcut, quick suggestion chips, category `FilterPills`, Price Range, Sort, exact model #1 ranking, `EmptyState` | **Working** |
| Bulk & Corporate Quote Builder (`/bulk-corporate-orders/`) | 5 Occasions, 4 Quantities, 6 multi-select Award Families (with last-item guard), full-row `role="switch"` engraving toggle, live summary preview, WhatsApp CTA, Phone CTA, `Copy Enquiry Summary` clipboard + toast, FAQ Accordion | **Working** |
| Theme Switching & Persistence | Anti-FOUC head script, system `prefers-color-scheme` detection, `localStorage` persistence across reload/navigation, synchronized `th-theme-change` & `storage` events across Header, Drawer, and browser tabs | **Working** |
| Error & Edge-Case Recovery | HTTP `404` on invalid category/product/mismatched pair with recovery CTAs; graceful `ProtectedImage` fallback (`Image unavailable`) on ImageKit CDN outage; runtime `error.tsx` boundary | **Working** |
| Third-Party Analytics (GA4) | `G-ZSVZ9KB868` via `next/script` `lazyOnload` | **External / Not verifiable offline** |
| Cart / Checkout / Auth / Database | Not part of Trophy House Indore's enquiry-first static catalogue architecture | **Not implemented (by design)** |

### Bugs Discovered & Fixed in Phase 6

1. **Dual `ThemeToggle` Desync on Tablet (`src/components/ThemeToggle.tsx`):** Toggling theme in the mobile drawer left the Header `ThemeToggle` icon & `aria-label` stale until page reload. **Fix:** Broadcast `th-theme-change` custom event + `storage` listener so all mounted instances and open tabs stay synchronized.
2. **Broken Image UI on ImageKit CDN Outage (`src/components/ProtectedImage.tsx`):** Failed CDN requests rendered broken `<img>` placeholders. **Fix:** Added `onError` state rendering an accessible gold-accented `"Image unavailable"` placard (`data-img-fallback="true"`).
3. **React Duplicate Key Collision on Shared Model Numbers (`CategoryGrid.tsx`, `SearchClient.tsx`, `page.tsx`, `[productSlug]/page.tsx`):** Unit testing revealed 3 pairs of distinct products in `products.json` sharing a `productNo` with unique slugs (`#3089`, `#3090`, `#6065`). **Fix:** Switched all product grid `key` props to `${p.categorySlug}/${p.slug}` and updated `relatedProducts` lookup to match on `p.slug`.

### Automated Tests Added & Results

- **Zero-Dependency Unit & Data-Integrity Suite ([tests/catalogue.test.mjs](file:///e:/E/Trophy%20House/tests/catalogue.test.mjs), `npm test`):** **6 / 6 PASS** (`112ms`) — verifies all 526 products, exact 6 category totals, unique route keys, featured specimens, Hero model `#6009`, and `siteConfig`/`categories` helpers.
- **Playwright End-to-End Regression Suite ([tests/e2e_regression.py](file:///e:/E/Trophy%20House/tests/e2e_regression.py)):** **25 / 25 PASS** (`0 failures`) — covers navigation, breadcrumbs, SEO endpoints, dual `ThemeToggle` sync, system dark & reload persistence, category sorting/filtering/pagination, product size+qty WhatsApp URL, clipboard copy, lightbox 1.45× zoom, search `?q=` hydration & `/` shortcut, `#3089` shared-model regression, bulk builder guards & clipboard, HTTP 404 edge cases, ImageKit CDN outage fallback, `0` console errors, and `0` hydration warnings.

---

## Phase 7 — Extreme Visual QA, Design Consistency & Pixel-Level Refinement

### Computed-Style Design System Telemetry (`1440×900`, 12 Visual Routes)

- **Horizontal Shell Alignment:** `78 / 78` `.max-w-shell` containers across all 12 routes align at exact `x = 128px` left and `x = 1312px` right (`0px` drift).
- **Display Typography Hierarchy:** Consistent `Fraunces` (`600` weight) across all 12 routes — `60px` (`lh: 62.4px`, `-1.5px`) on editorial display routes (`/`, all 6 categories, `/bulk-corporate-orders/`, `/_not-found`) and `37.36px` (`lh: 41.84px`, `-0.75px`) on utility/product detail routes (`/[category]/[productSlug]/`, `/search/`).
- **Product Card Geometry:** Uniform `281px × 489px`, `16px` border radius across all 6 categories, Related Products, and Search (`0px` height variance between `₹` bands and `"Price on enquiry"` cards).

### Visual Defects Discovered & Root-Cause Fixes Applied

1. **CSS-Variable Opacity Modifier Support (`tailwind.config.ts`):** Tailwind CSS v3 dropped alpha modifiers (`/12`, `/15`, `/22`, `/25`, `/60`, `/75`, `/90`, `/92`, `/94`, `/95`) on raw `var(--c-*)` hex tokens — causing inactive `₹` symbols (`text-subtle/25`) to render at 100% opacity, subtle pedestal rings (`border-gold-bright/22`) to drop/harden, and `bg-surface/92` lightbox buttons to render transparent over bright trophy photography. **Fix:** Wrapped all 46 color tokens in `tailwind.config.ts` with `color-mix(in srgb, var(${cssVar}) calc(<alpha-value> * 100%), transparent)` and registered `12`, `22`, `92`, `94` opacity steps.
2. **Double `×` Clear Buttons in `SearchInput` (`src/styles/globals.css`):** Chromium's native blue `::-webkit-search-cancel-button` rendered beside our custom `IconClose` clear button on `/search/` and category search inputs. **Fix:** Suppressed native WebKit search decorations in `@layer base`.
3. **Floating Lightbox Zoom Button Contrast Over Bright Trophies (`src/components/ProductGallery.tsx`):** Upgraded `Model`, `Inspect`, and `Zoom detail / Reset zoom` pills to crisp opaque `bg-surface shadow-md` so dark-mode champagne text maintains high contrast even directly over white marble/wood trophy bases.
4. **3px `PriceBand` Card Height Drift (`src/components/PriceBand.tsx`):** Locked both `₹` band and `"Price on enquiry"` variants to `min-h-[20px] items-center`, eliminating the 3px height mismatch (`485px` vs `488px` → uniform `489px`).
5. **Duplicate Toast Stacking (`src/components/ui/Toast.tsx`):** Deduplicated active toasts by message text so repeated copy clicks refresh cleanly without stacking identical pills.

### Final Acceptance Validation

- **Screenshots Inspected:** 21 Light & Dark screenshots (all remaining 5 categories: Acrylic, ABS, Metal, Medals, Badges; Homepage baseline; active Product Detail + Toast; 1.45× zoomed Lightbox; Search EmptyState; `390px` Mobile Drawer; ImageKit CDN outage fallback) + post-fix re-captures verified visually.
- **Automated Suites:** `npm test` (**6 / 6 PASS**), `python tests/e2e_regression.py` (**25 / 25 PASS**), `npx tsc --noEmit` (**0 errors**), `npm run build` (**537 / 537 static pages** in `6.2s`).
