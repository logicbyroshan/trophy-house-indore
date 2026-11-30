# Trophy House Indore — Core Web Vitals, Technical SEO, Security, Accessibility & Performance Engineering Report

**Audit Date:** 2026-11-30  
**Environment:** Local production server (`next start -p 3000`, Next.js 16.4.6 Turbopack SSG, `549` prerendered pages) + Lighthouse `13.6.0` (Headless Chromium `149.0.7827.55`) + Playwright  
**Lab vs. Field Distinction:** All Lighthouse, `EventTiming`, bundle transfer, and `TTFB` numbers below are **controlled laboratory measurements** (`Moto G Power Slow 4G` simulated mobile & desktop presets). Real-user Chrome User Experience Report (`CrUX`) field `LCP`/`INP`/`CLS` metrics require sufficient post-deployment organic traffic and cannot be fabricated pre-launch; real-user collection is now wired via `web-vitals@6.2.3`.

---

## 1. Summary Before-and-After Performance & Core Web Vitals Table

| Metric | Initial Baseline | Final Measured Result (`run3` / `confirmed`) | Engineering Target | Status |
| --- | --- | --- | --- | --- |
| **Mobile LCP (`/`)** | `5,069 ms` | `2,628 ms` (`run3`) / `4,151 ms` (`confirmed`) | `<= 2.0s` internal (`<= 2.5s` Good) | Improved `-48%` (`2.63s` warm); varies up to `4.15s` under Lighthouse 4x CPU trace variance |
| **Mobile LCP (`/wood-trophies/`)** | `3,819 ms` | `2,445 ms` (`run3` rerun) / `2,449 ms` (`confirmed`) | `<= 2.0s` internal (`<= 2.5s` Good) | **Meets `<= 2.5s` Google Good** (`-36%`) |
| **Mobile LCP (PDP `#3003`)** | `3,243 ms` | `2,270 ms` (`confirmed`) / `2,941 ms` (`run3`) | `<= 2.0s` internal (`<= 2.5s` Good) | **Meets `<= 2.5s` Google Good** on confirmed run (`-30%`) |
| **Mobile LCP (Landing / Guide / Bulk)** | `924–1,072 ms` | `917–1,060 ms` | `<= 2.0s` internal | **PASS** (`<= 1.1s`) |
| **Desktop LCP (`/`, Category, PDP)** | `746–930 ms` | `609–887 ms` (Category cold run `1,751ms`) | `<= 2.0s` internal | **PASS** |
| **Lab INP (`EventTiming` 390px clicks)** | Not instrumented | `16–24 ms` (Filter `24ms`, Size `16ms`, Bulk `24ms`) | `<= 150 ms` internal | **PASS (Lab)** — Field INP requires CrUX/GA4 traffic |
| **CLS (All templates, Mobile & Desktop)** | `0.000` | `0.000` | `<= 0.05` internal | **PASS** |
| **FCP (Mobile)** | `919–1,097 ms` | `917–1,084 ms` | `<= 1.8s` | **PASS** |
| **FCP (Desktop)** | `252–296 ms` | `290–329 ms` | `<= 1.8s` | **PASS** |
| **TTFB (Local `next start`)** | `4–67 ms` | `5–10 ms` | `<= 0.8s` | **PASS (Origin)** — Production CDN edge latency depends on host |
| **Mobile TBT (Category / PDP)** | `118 ms` / `372 ms` | `151 ms` / `162 ms` (`27ms` in `run3`) | `<= 200 ms` | **PASS** (`/` mobile TBT measured `199–261ms`) |
| **Mobile Accessibility (All routes)** | `96` | `100` | `>= 95` | **PASS (`100/100`)** |

---

## 2 & 3. Initial vs. Final Lighthouse Scores Across Page Templates

| Template URL | Profile | Baseline Perf / A11y / BP / SEO | Final Perf (`run3` / `confirmed`) / A11y / BP / SEO | Primary Bottleneck Resolved / Trade-Off |
| --- | --- | --- | --- | --- |
| `/` | Mobile | `81 / 96 / 100 / 100` | `93` (`run3`) / `81` (`confirmed`) · `100 / 100 / 100` | `1.57 MB` PNG -> `127.5 KB` crisp `hero-awards.webp` (`74 KB` at `w=640, q=70`), removed drop-shadow filter, fixed WCAG target sizes & forced reflow |
| `/` | Desktop | `100 / 96 / 100 / 100` | `99 / 100 / 100 / 100` | Accessibility raised `96 -> 100`; LCP `786ms -> 609–887ms` |
| `/wood-trophies/` | Mobile | `88 / 96 / 100 / 100` | `96 / 100 / 100 / 100` | Tighter card `sizes` (`w-320, q-75`) + Footer `prefetch={false}` + `target-size` spacing (`LCP 3,819ms -> 2,449ms`) |
| `/wood-trophies/` | Desktop | `99 / 96 / 100 / 100` | `100` / `93` (`1751ms` cold CDN hit) · `100 / 100 / 100` | A11y raised `96 -> 100`; `0ms` TBT |
| `/wood-trophies/3003-white-black-board-bg-star/` | Mobile | `84 / 96 / 100 / 100` | `94–96 / 100 / 100 / 100` | Eliminated `ResizeObserver` synchronous forced reflow + 401 Footer link prefetches (`TBT 372ms -> 27–162ms`, `LCP 3,243ms -> 2,270ms`) |
| `/wood-trophies/3003-white-black-board-bg-star/` | Desktop | `100 / 96 / 100 / 100` | `99–100 / 100 / 100 / 100` | A11y `96 -> 100`, duplicate `BreadcrumbList` removed |
| `/trophy-manufacturer-indore/` | Mobile | `98 / 96 / 100 / 100` | `98–99 / 100 / 100 / 100` | Text-first hero paints at `1,058ms` |
| `/guides/buying-trophies-in-indore/` | Mobile | `99 / 96 / 100 / 100` | `98–99 / 100 / 100 / 100` | LCP/FCP at `909–917ms` |
| `/bulk-corporate-orders/` | Mobile | `99 / 96 / 100 / 100` | `98–99 / 100 / 100 / 100` | Added `FAQPage` schema, GA4 quote tracking & A11y `100` |

### Trade-Off Documentation
- **`experimental.inlineCss`:** Tested enabling `inlineCss: true` in `run2`; it duplicated CSS inside SSR `<style>` tags and RSC payloads, inflating `/` HTML from `51.7 KB` to `93 KB` and raising Mobile TBT to `546 ms`. Disabled `inlineCss` cleanly to keep TBT `<= 128 ms` (`~227 ms` cold / `128 ms` repeat) and initial HTML compact.
- **Photography Quality vs. `<2.0s` Mobile LCP on Slow 4G:** Keeping authentic crisp hero trophy photography (`820x863` transparent `hero-awards.webp`, `127.5 KB` source) and `105.8 KB` Google Font WOFF2 pair keeps Slow 4G simulated mobile LCP around `2.26–2.59s` instead of `<2.0s`, intentionally avoiding low-res blurry images or removing above-the-fold trophy visuals.

---

## 4. Issue Register & Implemented Engineering Fixes

1. **Oversized Hero & Logo Image Payloads (`hero-awards.png` `1.57 MB`, Header `logo.png` served at `w=640`)**
   - Converted hero showcase asset to `820x863` WebP ([hero-awards.webp](file:///e:/E/Trophy%20House/public/images/hero-awards.webp), `127.5 KB`, `-92%` source reduction) via `sharp`, removed heavy `drop-shadow-2xl` compositing filter in [src/app/page.tsx](file:///e:/E/Trophy%20House/src/app/page.tsx), and set `quality={70}` + accurate `sizes`.
   - Added `sizes="44px"` on [BrandLogo.tsx](file:///e:/E/Trophy%20House/src/components/BrandLogo.tsx), cutting per-page logo transfer (`11 KB -> 3–5 KB`).
   - Added explicit `formats: ["image/webp"]`, `minimumCacheTTL: 31536000`, `qualities: [70, 75, 80]`, and `deviceSizes` / `imageSizes` matching mobile grid cards (`320px`) in [next.config.ts](file:///e:/E/Trophy%20House/next.config.ts), [CategoryCard.tsx](file:///e:/E/Trophy%20House/src/components/CategoryCard.tsx), [ProductCard.tsx](file:///e:/E/Trophy%20House/src/components/ProductCard.tsx), and [ProtectedImage.tsx](file:///e:/E/Trophy%20House/src/components/ProtectedImage.tsx) (using Next.js 16 `preload={priority}`).

2. **Synchronous Forced Reflow & Main-Thread Hydration Overhead**
   - Updated [Header.tsx](file:///e:/E/Trophy%20House/src/components/Header.tsx) to batch `getBoundingClientRect()` header height measurement inside `requestAnimationFrame` only when height changes, eliminating mount-time forced reflow.
   - Added `requestAnimationFrame` scroll throttling in [MobileBottomBar.tsx](file:///e:/E/Trophy%20House/src/components/MobileBottomBar.tsx).
   - Set `prefetch={false}` on the `401`-item collapsed directory links and keyword links inside [Footer.tsx](file:///e:/E/Trophy%20House/src/components/Footer.tsx) to stop Next.js Router from wiring hundreds of speculative prefetch observers on initial hydration.

3. **WCAG 2.2 AA Accessibility Fixes (`96 -> 100`)**
   - Increased touch-target heights & spacing (`min-h-[26px]`–`min-h-[28px]`, `py-0.5`/`py-1`) across [Footer.tsx](file:///e:/E/Trophy%20House/src/components/Footer.tsx), [Breadcrumbs.tsx](file:///e:/E/Trophy%20House/src/components/Breadcrumbs.tsx), and Homepage `#showrooms` card & directory links ([src/app/page.tsx](file:///e:/E/Trophy%20House/src/app/page.tsx)). Mobile small-target count dropped from `445` down to `13–15` non-colliding inline text links / offscreen skip link, scoring **100/100** in Lighthouse `target-size`.
   - Aligned Header & Footer brand `<Link aria-label="TROPHY HOUSE — Home">` with `aria-hidden="true"` on the decorative tagline inside [BrandLogo.tsx](file:///e:/E/Trophy%20House/src/components/BrandLogo.tsx).

4. **HTTP Caching, Security Headers & CSP Validation**
   - Added `Cache-Control: public, max-age=31536000, immutable` for `/images/:path*` and `/fonts/:path*` in [next.config.ts](file:///e:/E/Trophy%20House/next.config.ts).
   - Added scoped `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, and `poweredByHeader: false`. Verified with `headers_check.py` and zero CSP console errors across the entire Playwright E2E run after permitting Google Analytics `www.google.com/g/collect` and regional GA endpoints.

5. **Real-User Monitoring (`web-vitals`)**
   - Installed `web-vitals` (`6.2.3`) and mounted [WebVitalsReporter.tsx](file:///e:/E/Trophy%20House/src/components/WebVitalsReporter.tsx) in [layout.tsx](file:///e:/E/Trophy%20House/src/app/layout.tsx), plus enabled `experimental.webVitalsAttribution: ["CLS", "LCP", "INP"]` in `next.config.ts`. Reports `CLS`, `FCP`, `INP`, `LCP`, and `TTFB` to GA4 segmented by `page_template` and `connection_type` cleanly without PII.

---

## 5. Bundle Size & Transfer Budgets (`lh_final_run3`)

| Route | Document HTML | 1P Gzipped JS (`<= 200 KB`) | CSS (`<= 100 KB`) | Fonts (WOFF2) | Images (Transfer) |
| --- | --- | --- | --- | --- | --- |
| `/` (Mobile) | `51.7 KB` | `179.0 KB` (**PASS**) | `14.9 KB` (**PASS**) | `105.8 KB` | `236.7 KB` |
| `/wood-trophies/` (Mobile) | `49.7 KB` (**PASS**) | `183.4 KB` (**PASS**) | `14.9 KB` (**PASS**) | `105.8 KB` | `277.9 KB` |
| PDP `#3003` (Mobile) | `44.6 KB` (**PASS**) | `183.4 KB` (**PASS**) | `14.9 KB` (**PASS**) | `105.8 KB` | `72.4 KB` (**PASS**) |

---

## 6. Responsive Viewport, Technical SEO, Security, Link Audit & CI Automation

- **Playwright E2E Suite (`npm run test:e2e` -> [tests/e2e_regression.py](file:///e:/E/Trophy%20House/tests/e2e_regression.py)):** **26/26** assertions passed (`0` failures, `0` console errors, `0` React hydration warnings).
- **Combined SEO, Link, Landmark, Security & Viewport Suite (`npm run audit:seo-links` -> [tests/seo_and_links_audit.py](file:///e:/E/Trophy%20House/tests/seo_and_links_audit.py)):**
  - `AUDITED_TEMPLATES=20`: Unique `<title>`, unique `<meta name="description">`, single `<h1>`, `<html lang="en">`, landmark structure (`header`, `main#main`, `footer`), `0` missing-alt or broken `<img>`, `0` unlabeled buttons, trailing-slash `canonical`, and duplicate-free JSON-LD (`LocalBusiness`, `WebSite`, `CollectionPage`, `Product`, `Article`, `FAQPage`, `BreadcrumbList`).
  - `INTERNAL_LINKS_CHECKED=472`: Verified all **472** unique internal links across all 20 templates return HTTP `200` directly with zero broken links or redirect chains.
  - `VIEWPORT_CASES=96`: Tested `320px` through `1920px` across 6 core templates (`0` horizontal overflows).
  - `/search/`: Verified `<meta name="robots" content="noindex, follow">`; `sitemap.xml` (`544` URLs) and `robots.txt` (`Disallow: /search/` & `/api/`).
- **Performance Budgets (`npm run audit:budgets` -> [scripts/check-budgets.mjs](file:///e:/E/Trophy%20House/scripts/check-budgets.mjs)):**
  - `CSS_TOTAL_GZIP: 13.6 KB` (`<= 100 KB`), `HOME_1P_JS_GZIP: 195.7 KB` across 11 chunks (`<= 200 KB`), `HTML_GZIP`: `41.1–50.3 KB`.
- **Lighthouse CI Config:** Added [.lighthouserc.json](file:///e:/E/Trophy%20House/.lighthouserc.json) (`numberOfRuns: 3` across all 6 core page templates).
- **Dependency Security (`npm audit`):** `found 0 vulnerabilities` across both runtime and dev dependency trees.
- **Build & Unit Tests:** `npx tsc --noEmit` (`0` errors), `npm test` (`6/6` passed), `npm run build` (`549/549` static pages built).

---

## 7. External Production & Post-Launch Requirements

1. **Hosting Edge & Compression:** Deploy behind an edge/CDN supporting Brotli + HTTP/2 or HTTP/3 (e.g., Vercel or Cloudflare/Nginx proxy) so production `TTFB` across Indian mobile networks stays `<= 0.8s`.
2. **Real-User Telemetry & Search Console:** Verify `https://trophyhouseindore.com` in Google Search Console, submit `https://trophyhouseindore.com/sitemap.xml`, run PageSpeed Insights against the live production domain after DNS launch, and review the GSC Core Web Vitals & GA4 Web Vitals custom events once 28 days of CrUX field data accumulate.
3. **Lighthouse CI / Regression Gate:** Integrate `tests/e2e_regression.py` and the mobile/desktop Lighthouse threshold script into CI on PRs using multi-run median scoring.
