# Trophy House Indore — Complete SEO, AEO, GEO & Local Search Implementation Report

## 1. Executive Audit & Architecture Summary (Phase 1)

Trophy House (`https://trophyhouseindore.com`) operates on Next.js 16.4.6 App Router (`trailingSlash: true`) with Static Site Generation across all catalogue families, buyer guides, and local landing routes.

### Critical Gaps Found & Fixed During Phase 1–5
1. **Static vs Dynamic Sitemap/Robots:** Removed static `public/sitemap.xml` and `public/robots.txt` and replaced them with dynamic App Router routes ([sitemap.ts](file:///e:/E/Trophy%20House/src/app/sitemap.ts) and [robots.ts](file:///e:/E/Trophy%20House/src/app/robots.txt)). `sitemap.xml` now outputs **544** trailing-slash canonical URLs (`3` core pages, `5` landing routes, `4` guide articles, `6` category routes, and `526` individual product routes). `robots.ts` disallows `/api/` and `/search/`.
2. **Product Schema Error Prevention:** Previously, `src/app/[category]/[productSlug]/page.tsx` emitted an `Offer` object inside `Product` JSON-LD without `price`, which triggers Google Merchant/Product structured data errors on enquiry-first catalogues. Replaced with `buildProductJsonLd` ([seo.ts](file:///e:/E/Trophy%20House/src/lib/seo.ts)), emitting compliant `Product` schema cleanly without fabricated pricing. Also eliminated duplicate `BreadcrumbList` emission on PDPs.
3. **Internal Utility Noindex:** Added explicit `robots: { index: false, follow: true }` metadata to `/search/` (`src/app/search/page.tsx`) so parameterized query permutations do not dilute crawl budget.
4. **Missing Accessibility & Image Alt Text:** Updated `CategoryCard.tsx` from `alt=""` to descriptive alt text (`${category.title} — customized trophies and awards in Indore`) and enriched product/category OG images and Twitter cards across landing, guide, category, and product templates.

---

## 2. Keyword Architecture & Dedicated Landing Pages (Phases 2–4, 8–9)

See [KEYWORD_INTENT_MAP.md](file:///e:/E/Trophy%20House/docs/KEYWORD_INTENT_MAP.md) for the complete Cluster A–E mapping (Primary commercial, Product-specific, Transactional, Long-tail, and Hindi/Hinglish intents with zero fabricated volume estimates).

### New Dedicated Commercial & Product Landing Routes
Rendered server-side via [LandingPageTemplate.tsx](file:///e:/E/Trophy%20House/src/components/LandingPageTemplate.tsx) backed by [seoContent.ts](file:///e:/E/Trophy%20House/src/data/seoContent.ts):

| Route | Target Intent | Real SKUs Showcased | Schemas Emitted |
| --- | --- | --- | --- |
| `/trophy-manufacturer-indore/` | Primary Indore manufacturer, wholesale, MP supply & Hindi/Hinglish queries | Models `3003`, `4056`, `5002`, `6009`, `3017`, `7022`, `8053`, `3043` | `LocalBusiness`, `WebSite`, `CollectionPage`, `FAQPage`, `BreadcrumbList` |
| `/corporate-awards-indore/` | Corporate recognition, logo branding, Vijay Nagar / Pithampur IT & industrial buyers | Models `4056`, `3017`, `3018`, `3003`, `3043`, `4015`, `3007`, `8053` | `LocalBusiness`, `WebSite`, `CollectionPage`, `FAQPage`, `BreadcrumbList` |
| `/sports-trophies-medals-indore/` | Cricket, football, marathon medals, house badges & sports meets | Models `6009`, `6006`, `5002`, `5069`, `7022`, `7001`, `7005`, `8001` | `LocalBusiness`, `WebSite`, `CollectionPage`, `FAQPage`, `BreadcrumbList` |
| `/certificates/` | Framed certificates, certificate-plus-medal plaques, bulk institutional printing | Models `3017`, `3018`, `3016`, `3007`, `3008`, `3043`, `3001`, `3002` | `LocalBusiness`, `WebSite`, `CollectionPage`, `FAQPage`, `BreadcrumbList` |
| `/mementos-plaques-shields/` | Guest mementos, velvet presentation boxes, appreciation shields & farewell honours | Models `3043`, `3127`, `3099`, `5069`, `3005`, `3006`, `3003`, `4056` | `LocalBusiness`, `WebSite`, `CollectionPage`, `FAQPage`, `BreadcrumbList` |

---

## 3. AEO (Answer Engine Optimization) & GEO (Generative Engine Optimization) (Phases 7–9)

To earn Google AI Overviews, Featured Snippets, and LLM citations (ChatGPT Search, Perplexity, Gemini), a structured Knowledge Base hub and four editorial buyer guides were launched:

- **Hub Route:** `/guides/` ([src/app/guides/page.tsx](file:///e:/E/Trophy%20House/src/app/guides/page.tsx))
- **Article Routes:** `/guides/[slug]/` ([src/app/guides/[slug]/page.tsx](file:///e:/E/Trophy%20House/src/app/guides/[slug]/page.tsx))
  1. `/guides/buying-trophies-in-indore/` — Step-by-step trophy buying workflow, ceremony material matching, artwork inputs, and pricing factors.
  2. `/guides/acrylic-vs-wood-vs-metal-trophies/` — Structured HTML comparison matrix across Wood/MDF, Acrylic, Metal Cups, and ABS Metallic trophies.
  3. `/guides/customized-sports-medals-guide/` — Gold/silver/bronze medal specifications, ribbon branding, tournament quantities & turnaround inputs.
  4. `/guides/corporate-awards-certificate-printing/` — Vector artwork guidelines (CDR/AI/PDF), combined certificate frames, and chief guest felicitation picks.

Each guide pairs a **Quick Answer Summary** block right under the `<h1>` with clean comparison tables, interactive FAQs, `Article` + `FAQPage` + `BreadcrumbList` JSON-LD, and contextual internal links.

---

## 4. Technical SEO, Structured Data & Internal Linking (Phases 5–6, 10–11)

- **Structured Data Helper ([seo.ts](file:///e:/E/Trophy%20House/src/lib/seo.ts)):**
  - `buildLocalBusinessJsonLd()` encodes primary Usha Nagar address, GPS geo-coordinates, all 3 verified Indore counters (`department`), full `hasOfferCatalog` across 6 product families + certificates/mementos, and truthful `areaServed` across Indore + surrounding Madhya Pradesh markets (`Dewas`, `Ujjain`, `Pithampur`, `Mhow`, `Dhar`, `Sanwer`, `Rau`, `Hatod`, `Depalpur`, `Khargone`, `Khandwa`, `Shajapur`, `Ratlam`, `Bhopal`) without fabricating unverified store hours or non-existent branches.
  - `buildCollectionPageJsonLd()`, `buildFaqJsonLd()`, `buildProductJsonLd()`, `buildArticleJsonLd()`, and `BreadcrumbList`.
- **Internal Linking Network:**
  - **Homepage ([page.tsx](file:///e:/E/Trophy%20House/src/app/page.tsx)):** Added a clean Madhya Pradesh & Indore serviceability directory strip in `#showrooms` linking directly to all 5 landing pages and `/guides/` while preserving the visual design.
  - **Footer ([Footer.tsx](file:///e:/E/Trophy%20House/src/components/Footer.tsx)):** Updated category links and popular keyword links to point directly to SEO landing hubs and `/guides/` rather than search query parameters where appropriate.
  - **Bulk Orders ([bulk-corporate-orders/page.tsx](file:///e:/E/Trophy%20House/src/app/bulk-corporate-orders/page.tsx)):** Added `FAQPage` JSON-LD and Twitter/OG card metadata.

---

## 5. Analytics & Conversion Tracking (Phase 13)

Created [analytics.ts](file:///e:/E/Trophy%20House/src/lib/analytics.ts) exposing `trackConversion(eventName, params)` safely backed by GA4 (`G-ZSVZ9KB868` in [layout.tsx](file:///e:/E/Trophy%20House/src/app/layout.tsx)):
- `whatsapp_enquiry_click` (Product detail pages + Bulk Quote Builder)
- `phone_call_click` (Bulk Quote Builder direct call CTA)
- `bulk_quote_copy` (Bulk Quote Builder summary clipboard copy)
- `product_model_copy` (PDP `#model` copy button)
- `product_share` (PDP Web Share / link copy)

---

## 6. Build, E2E & Automated Schema Verification Results (Phase 14)

Executed clean verification after final code edits:
- **`npx tsc --noEmit`:** Passed with `0` TypeScript errors.
- **`npm test`:** `6/6` catalogue integrity and helper unit tests passed (`0` failures).
- **`npm run build`:** Next.js 16.4.6 Turbopack built cleanly, compiling all **549** static/SSG pages (`/` + categories + 526 products + 5 landing pages + guides hub + 4 guides + `bulk-corporate-orders` + `search` + `sitemap.xml` + `robots.txt`).
- **Playwright E2E Suite (`tests/e2e_regression.py`):** **26/26** assertions passed (`0` failures, `0` console errors, `0` hydration warnings).
- **Automated SEO & JSON-LD Audit (`20` key routes across all route types):**
  - `sitemap.xml` HTTP `200`, `544` unique trailing-slash `<loc>` entries.
  - `robots.txt` HTTP `200`, disallows `/api/` and `/search/`.
  - `/search/` contains `noindex, follow`.
  - Every audited route has unique `<title>`, unique `<meta name="description">`, exactly `1` `<h1>`, trailing-slash `canonical`, `0` broken images, and valid duplicate-free JSON-LD schemas.

---

## 7. Off-Page Local SEO, Google Business Profile & Owner Action Checklist (Phases 12, 15, 16)

Code deployment alone does not complete off-page local authority. Complete these owner actions immediately after deployment:

1. **Google Business Profile (GBP) Setup & Verification:**
   - Ensure consistent **NAP** (Name, Address, Phone) across the primary **166, Usha Nagar Extn., Indore (M.P.)** showroom profile and **74, Jawahar Marg** / **149, Sector-D2 Sanwer Road** units as appropriate under Google's multi-location guidelines.
   - **Action Needed — Opening Hours:** Code currently omits unverified opening hours (per `FINAL_AUDIT_REPORT.md`). Once exact showroom opening hours are confirmed, update GBP and add `openingHoursSpecification` cleanly inside `buildLocalBusinessJsonLd()` in `src/lib/seo.ts`.
   - Primary GBP Categories: *Trophy shop*, *Corporate gift supplier*, *Engraver*. Secondary: *Promotional products supplier*, *Print shop* (for certificates).
2. **Search Console & Indexing Submission:**
   - Verify `https://trophyhouseindore.com` in **Google Search Console** & **Bing Webmaster Tools**.
   - Submit `https://trophyhouseindore.com/sitemap.xml` and inspect `/trophy-manufacturer-indore/`, `/corporate-awards-indore/`, `/sports-trophies-medals-indore/`, `/certificates/`, `/mementos-plaques-shields/`, and `/guides/`.
   - Mark conversions in GA4 (`whatsapp_enquiry_click`, `phone_call_click`, `bulk_quote_copy`) as Key Events.
3. **High-Trust Indian & Madhya Pradesh Local Citations:**
   - Ensure matching NAP + website links on IndiaMART, Justdial, Sulekha, TradeIndia, ExportersIndia, and Indore Chamber/B2B directories.
4. **30 / 60 / 90-Day Post-Launch Roadmap:**
   - **Days 1–30:** Submit sitemap, verify GA4 Key Events, collect authentic customer reviews on GBP after institutional deliveries (with real customer consent—never fabricate reviews).
   - **Days 31–60:** Monitor GSC Search Queries for Indore, Dewas, Ujjain, and Pithampur impressions; identify high-impression trophy/badge models and expand dedicated photography or material notes where buyers ask recurring questions.
   - **Days 61–90:** Review WhatsApp enquiry conversion volume per landing page in GA4 and publish additional guides (e.g., school sports day planning checklists or brass vs acrylic care guides) aligned to real institutional queries.
