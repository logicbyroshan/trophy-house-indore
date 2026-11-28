# PROJECT DISCOVERY REPORT — TROPHY HOUSE INDORE

**Target Production Website:** https://trophyhouseindore.com/  
**Audit Date:** November 2026  
**Auditor / Architect:** Senior Full-Stack Engineer, QA & Security Specialist  

---

## 1. Executive Summary

Trophy House Indore is a premier manufacturer and supplier of awards, trophies, medals, badges, and corporate mementoes based in Indore, Madhya Pradesh, India. The live production website serves as a high-performance digital product catalogue with an enquiry-based conversion funnel (WhatsApp enquiries and direct phone calls), rather than a self-checkout e-commerce store.

The website features an exhaustive digital catalogue of **526 distinct designs** spanning six product categories, backed by in-house manufacturing on Sanwer Road and three physical showrooms across Indore.

---

## 2. Business Overview & Commercial Model

### 2.1 Corporate Identity & Heritage
- **Brand Name:** Trophy House
- **Brand Tagline:** *A Mark of Quality Awards*
- **Primary Positioning:** Manufacturer & supplier of trophies, medals & mementoes with own factory and 3 showrooms in Indore.
- **Geographic Coverage:** Indore and surrounding regions of Madhya Pradesh, catering to educational institutions (schools, colleges), corporate entities, government organizations, sports federations, and event organizers.

### 2.2 Physical Showrooms & Manufacturing Infrastructure
1. **Main Showroom:** 166, Usha Nagar Extn., Indore, Madhya Pradesh 452009
2. **Retail Branch:** 74, Jawahar Marg, Nandlal Pura Square, Indore, Madhya Pradesh 452004
3. **Showroom & Manufacturing Factory:** 149, Sector - D2, Sanwer Road, Industrial Area, Indore, Madhya Pradesh 452015

### 2.3 Contact Channels & Enquiry Funnel
- **Primary WhatsApp:** `+91 80855 77007` (wa.me/918085577007)
- **Primary Phone:** `+91 80855 77007`
- **Secondary Phone:** `+91 97545 00000`
- **Email:** `trophyhouse.indore@gmail.com`
- **Enquiry Mechanism:** Every product card and product detail view is wired to trigger tailored WhatsApp pre-filled messages:
  - *Product Enquiry:* `Hi Trophy House, I'm interested in "{Product Name}" (Model {No}, {Category}). Could you share availability and pricing?`
  - *Category Enquiry:* `Hi, I'm looking at your {Category} range. Could you help me choose?`
  - *Bulk Quote:* `Hi Trophy House, I'd like a quote for a bulk/corporate order. Occasion: ___ Quantity: ___ Budget per piece: ___`

### 2.4 Pricing Model
- **No static e-commerce checkout:** Because trophies and mementoes require customisation (laser engraving, UV printing, ribbons, foil stamping, size variations, and volume discounts), prices are structured into 4 indicative tiers (`₹` to `₹₹₹₹`):
  - **Band 1:** Entry range (1 of 4) — 206 products
  - **Band 2:** Mid range (2 of 4) — 104 products
  - **Band 3:** Upper range (3 of 4) — 65 products
  - **Band 4:** Premium range (4 of 4) — 16 products
  - **Unassigned / On Enquiry:** 135 products (Medals, Badges)
- Exact pricing is quoted on enquiry based on volume, engraving specifications, and delivery timelines.

---

## 3. Product Catalogue Architecture

The catalogue contains **526 active product models** classified into 6 core categories:

| Category | Slug | Total Products | Display Type | Has Sizes | Price Bands |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Wood Trophies** | `wood-trophies` | **186** | `NORMAL` | Yes (11" to 16.5"+) | Bands 1-4 |
| **Acrylic Trophies**| `acrylic-trophies` | **51** | `NORMAL` | Yes | Bands 1-4 |
| **ABS Trophies** | `abs-trophies` | **109** | `NORMAL` | Yes | Bands 1-4 |
| **Metal Trophies** | `metal-trophies` | **59** | `NORMAL` | Yes | Bands 1-4 |
| **Medals** | `medals` | **28** | `PHOTO_ONLY` | Yes | On Enquiry |
| **Badges** | `badges` | **93** | `PHOTO_ONLY` | Yes | On Enquiry |
| **TOTAL** | | **526** | | | |

### Key Product Metadata Attributes
- `productNo`: Integer unique model number (3001-3186 for Wood, 4001-4051 for Acrylic, 5001-5109 for ABS, 6001-6059 for Metal, 7001-7028 for Medals, 8001-8093 for Badges)
- `category`: Category title (Wood, Acrylic, ABS, Metal, Medals, Badges)
- `categorySlug`: URL category segment (`wood-trophies`, etc.)
- `categoryTitle`: Formal category name ("Wood Trophies", etc.)
- `name`: Descriptive model name (or null for generic model numbers)
- `slug`: Canonical URL slug (e.g. `3001-ch-2-flower-with-abs-8-plate`)
- `image`: Exact asset filename in storage (e.g. `3001.png`)
- `displayType`: `NORMAL` (shows title, model, sizes, price band) or `PHOTO_ONLY` (used for Medals/Badges, showing model number and price band)
- `sizes`: Array of dimensions (e.g. `["9.5”", "10”", "11.75”", "13.5”", "16.5”"]`)
- `priceBand`: 1, 2, 3, 4, or null
- `newArrival`: Boolean flag
- `bestSeller`: Boolean flag (28 products across catalogue)
- `featured`: Boolean flag (11 handpicked featured products)

---

## 4. Page Layouts & Component Analysis

### 4.1 Header & Navigation
- **Utility Top Bar (Desktop):** Value proposition ("Manufacturer & supplier of trophies, medals & mementoes — three showrooms in Indore") + direct email & phone link.
- **Main Bar:**
  - Brand Logo: Custom logo mark (`/logo.png`) + Typography ("TROPHY HOUSE" in bold red and tagline "A Mark of Quality Awards" in custom *Shree Lipi 0332* font).
  - Search Pill: Direct trigger to `/search/` with design count ("Search 526 designs").
  - Theme Toggle: Instant client toggle with local storage persistence and zero flash.
  - Phone Link: `+91 80855 77007` click-to-call button.
  - WhatsApp Enquire Button: Prominent brand green CTA with SVG icon.
  - Mobile Menu Hamburger: Opens full-height modal slide-over navigation with trap focus and Escape key dismissal.
- **Category Sub-Navigation:**
  - Desktop: Sticky horizontal navigation links with gold-line hover underline indicator and "Bulk & Corporate Orders →" highlighted.
  - Mobile: Smooth horizontal scrolling rail of category pills.

### 4.2 Homepage Sections
1. **Hero Section:** Dark "ink-band" theme with gold gradients, tagline "Awards worthy of the achievement", trust metrics (526+ Designs, 6 Categories, 3 Showrooms), primary and secondary CTAs, and hero floating plinth displaying Metal Cup DM (`6009.png`).
2. **Trust / Differentiator Strip:** 4 value points: Own manufacturing, Custom engraving, Bulk supply, 3 showrooms.
3. **Category Cards Grid:** 6 cards with plinth backgrounds, hover zoom animation, design count badges, and direct category links.
4. **Best Sellers Section:** 8 curated top-selling trophies with "Popular" and "New" badges, size counts, and 4-tier price indicator.
5. **Bulk & Corporate Order Banner:** High-conversion dark band with bulleted perks and dual quote request buttons.
6. **Featured Pieces:** 8 statement handpicked mementoes.
7. **Showrooms Grid:** 3 showroom address cards with direct Google Maps directions links.
8. **Footer:** Company bio, material tags, category links, showroom addresses, contact phone/email links, and legal notice.
9. **Mobile Bottom Sticky Bar:** Fixed at screen bottom on viewports <768px with instant Search, Call, and WhatsApp quick actions.

### 4.3 Category Listing Pages
- Sticky filter bar with live client-side search input and 4-way sorting (Curated, Price: Low to High, Price: High to Low, Model Number).
- Responsive grid (2 cols mobile, 3 cols tablet, 4 cols desktop).
- Pagination / Load More button (24 items per batch).
- Empty state with clear suggestions and instant clear button.
- "Browse other categories" footer navigation.

### 4.4 Product Detail Pages
- Full breadcrumbs with Schema.org JSON-LD structured data.
- Plinth image container with protected image interaction (anti-drag, context menu disabled).
- High-res ImageKit delivery with dynamic responsive sizing.
- Indicative price band indicator + explanatory footnote.
- Size badge pill list.
- Pre-filled WhatsApp enquiry CTA button with product title and model number.
- Value proposition badges (Engraving or printing available, Made in our own factory).
- "More in {Category}" recommendation grid with 4 alternative items.

### 4.5 Bulk & Corporate Orders Page (`/bulk-corporate-orders/`)
- Dedicated B2B landing page with customized hero.
- 3 key advantages: Manufactured in-house, Engraving & branding, Delivered to your venue.
- "What we supply" event grid: Annual day & sports day, Employee recognition, College fests & competitions, Custom corporate mementoes.
- 4-step workflow: 01 Tell us occasion, 02 We suggest & quote, 03 Approve artwork, 04 Manufacture & deliver.
- Direct contact cards and dual action CTAs.

### 4.6 Search Page (`/search/`)
- Omnibox search input with auto-focus and clear button.
- Horizontal category pill rail to filter by category slug or view all 526 designs.
- Intelligent ranking: exact model match (score 0), prefix name match (score 1), substring match (score 2), multi-term token matching.
- Live result count badge and "Load 24 more" pagination.

### 4.7 404 Error Page
- Branded "This page has left the podium" empty state with navigation buttons back to Home and Search.

---

## 5. Security & Infrastructure Discovery

- **HTTPS & TLS:** TLS 1.3 enabled, Google Trust Services WR3 SSL Certificate valid through February 3, 2027.
- **Server Platform:** Firebase Hosting via Google Cloud Fastly/Varnish edge network.
- **Media Delivery:** CDN image endpoint at `ik.imagekit.io/trophyhouseindore` with on-the-fly format transformation (`f-auto`), compression (`q-80`, `q-85`), and responsive widths (`w-360`, `w-400`, `w-480`, `w-800`, `w-1000`, `w-1200`).
- **Missing / Flawed Areas Identified on Live Production Site:**
  - Missing Content-Security-Policy (CSP) header.
  - Missing X-Frame-Options or frame-ancestors.
  - Missing X-Content-Type-Options.
  - Missing Permissions-Policy.
  - Missing Referrer-Policy header.
  - Broken `/favicon.ico` returning 404 HTTP status.
  - Broken `/manifest.webmanifest` / `/manifest.json` returning 404 HTTP status.
  - Missing canonical tag on the Homepage.
  - Missing robots meta tag on product pages allowing accidental indexing of incomplete descriptions.

These identified issues will be remediated systematically during reconstruction and optimization.
