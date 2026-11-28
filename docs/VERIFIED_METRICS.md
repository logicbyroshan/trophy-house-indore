# TROPHY HOUSE INDORE — INDEPENDENTLY VERIFIED METRICS LEDGER

**Measurement Environment:** Windows 11 · Node.js `v24.14.0` · Next.js `16.4.6` (`next start -p 3000`) · Chrome Headless + Lighthouse `13.6.0` · Playwright Python  
**Data Type:** Laboratory / local production build verification (no real-user CrUX field telemetry collected).

---

## 1. Fresh Phase 9 Multi-Run Lighthouse Measurements (Retained JSONs)

> Exact output from `scratch/phase9_audit/phase9_lh_summary.json` (and `lh/*_r1.json`, `lh/*_r2.json`):

| Route | Preset | Run 1 (P/A/BP/S) | Run 2 (P/A/BP/S) | FCP (ms) | LCP (ms) | TBT (ms) | CLS |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` (Homepage) | **Mobile (4G)** | `90 / 100 / 100 / 100` | `88 / 100 / 100 / 100` | `937`, `914` | `3100`, `3156` | `225`, `281` | `0`, `0` |
| `/wood-trophies/` | **Mobile (4G)** | `99 / 100 / 100 / 100` | `99 / 100 / 100 / 100` | `916`, `908` | `916`, `908` | `104`, `98` | `0`, `0` |
| `/wood-trophies/3003-.../` | **Mobile (4G)** | `90 / 100 / 100 / 100` | `93 / 100 / 100 / 100` | `910`, `909` | `3137`, `3122` | `226`, `98` | `0.0001`, `0.0001` |
| `/` (Homepage) | **Desktop** | `100 / 100 / 100 / 100` | `100 / 100 / 100 / 100` | `253`, `250` | `689`, `684` | `0`, `0` | `0`, `0` |
| `/wood-trophies/3003-.../` | **Desktop** | `100 / 100 / 100 / 100` | `100 / 100 / 100 / 100` | `252`, `251` | `687`, `776` | `0`, `0` | `0`, `0` |

### Additional Verified Phase 8 Desktop & Mobile Route Measurements (Pre-Phase-9 Micro-Edit)
- `/wood-trophies/` Desktop: `[100, 97]` (`avg: 98.5`, `A11y: 100`, `BP: 100`, `SEO: 100`, `LCP: 958ms`, `CLS: 0`)
- `/bulk-corporate-orders/` Desktop: `[100, 100]` (`avg: 100`, `A11y: 100`, `BP: 100`, `SEO: 100`, `LCP: 258ms`, `CLS: 0`)
- `/bulk-corporate-orders/` Mobile: `[100, 99]` (`avg: 99.5`, `A11y: 100`, `BP: 100`, `SEO: 100`, `LCP: 909ms`, `CLS: 0`)
- `/search/` Desktop: `[100, 100]` (`avg: 100`, `A11y: 100`, `BP: 100`, `SEO: 69*`, `LCP: 251ms`, `CLS: 0`)
- `/search/` Mobile: `[99, 99]` (`avg: 99`, `A11y: 100`, `BP: 100`, `SEO: 69*`, `LCP: 912ms`, `CLS: 0`)

*\*Expected `SEO: 69` on `/search/` due to `Disallow: /search/` in `public/robots.txt`.*

---

## 2. Route, Catalogue, Static Generation & Sitemap Verification

| Verification Check | Verified Result |
| :--- | :--- |
| Catalogue records (`src/data/products.json`) | **526** (`186` Wood, `51` Acrylic, `109` ABS, `59` Metal, `28` Medals, `93` Badges) |
| Missing mandatory fields (`image`/`slug`/`categorySlug`) | **0** |
| Real-time stock/availability fields in `products.json` | **None (`false`)** — confirmed enquiry-first catalogue |
| `public/sitemap.xml` URLs | **534** unique URLs (`0` duplicates, `0` missing, `0` extra vs expected indexables) |
| `.next/server/app/**/*.html` files generated | **537** HTML files |
| Live HTTP `GET` check across all 535 active URLs | **535 / 535** returned HTTP **`200`** (`0` failures) |
| Public static assets (`robots.txt`, `sitemap.xml`, icons, manifest) | **6 / 6** returned HTTP **`200`** |
| Invalid URL `404` check (`/non-existent-phase9-404/`) | Returned HTTP **`404`** |
| Featured specimens on ImageKit (`3003`, `4056`, `5002`, `6006`, `6009`, `7022`, `8053`) | **7 / 7** `HEAD` checks returned **`200`** (`23–49 KB`) |

---

## 3. Build, Test, Security & Bundle Verification

| Check | Result |
| :--- | :--- |
| `npx tsc --noEmit` | **PASS** (`0` errors) |
| `npm run build` | **PASS** (`1.35s` compile, `2.2s` TS, `5.7s` SSG for `537/537` pages) |
| `npm test` (`tests/catalogue.test.mjs`) | **PASS** (`6 / 6` tests in `114ms`) |
| `python tests/e2e_regression.py` | **PASS** (`25 / 25` assertions, `0` console errors, `0` hydration warnings) |
| `npm run lint` | **FAIL** (`Invalid project directory ... \lint` — `next lint` removed in Next.js 16; ESLint not installed) |
| `npm audit` | **PASS** (`0` vulnerabilities across all severity levels) |
| `.env*` secret files in repo | **0 files** |
| Live HTTP security headers | `nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`, `camera=(), microphone=(), geolocation=()`, `HSTS`, `X-Powered-By: None`, `Content-Security-Policy: None` |
| Shared CSS bundle (`.next/static/`) | `68.2 KB` raw / **`12.7 KB` gzip** |
| All JS chunks combined (`.next/static/chunks/`) | `663.7 KB` raw (`15` chunks total) |
