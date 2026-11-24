# ROUTE & URL INVENTORY

**Project:** Trophy House Indore  
**Canonical Base URL:** `https://trophyhouseindore.com`  
**Total URLs in Production Sitemap:** 534 URLs  
**Verified Routing Convention:** All canonical paths end with a trailing slash (`/`).

---

## 1. Top-Level Core Routes

| Route | Canonical URL | Page Purpose | Key Components & Functionality | Indexing Status |
| :--- | :--- | :--- | :--- | :---: |
| **Home** | `https://trophyhouseindore.com/` | Primary brand portal and showcase | Hero, Metrics (526+ designs, 6 categories, 3 showrooms), Category overview, Best sellers, Corporate order banner, Featured pieces, Showrooms, Header/Footer | `index, follow` |
| **Bulk Orders** | `https://trophyhouseindore.com/bulk-corporate-orders/` | B2B & Bulk enquiry landing page | Breadcrumbs, Custom quote hero, 3 Pillars, Event types grid, 4-step workflow, WhatsApp CTA, Direct call links | `index, follow` |
| **Wood Trophies** | `https://trophyhouseindore.com/wood-trophies/` | Category listing (186 products) | Breadcrumbs, Range overview, Sticky search & 4-way sort, 24/page load more, WhatsApp enquiry CTA, Cross-category nav | `index, follow` |
| **Acrylic Trophies** | `https://trophyhouseindore.com/acrylic-trophies/` | Category listing (51 products) | Breadcrumbs, Range overview, Sticky search & 4-way sort, 24/page load more, WhatsApp enquiry CTA, Cross-category nav | `index, follow` |
| **ABS Trophies** | `https://trophyhouseindore.com/abs-trophies/` | Category listing (109 products) | Breadcrumbs, Range overview, Sticky search & 4-way sort, 24/page load more, WhatsApp enquiry CTA, Cross-category nav | `index, follow` |
| **Metal Trophies** | `https://trophyhouseindore.com/metal-trophies/` | Category listing (59 products) | Breadcrumbs, Range overview, Sticky search & 4-way sort, 24/page load more, WhatsApp enquiry CTA, Cross-category nav | `index, follow` |
| **Medals** | `https://trophyhouseindore.com/medals/` | Category listing (28 products) | Breadcrumbs, Range overview, Sticky search & 4-way sort, 24/page load more, WhatsApp enquiry CTA, Cross-category nav | `index, follow` |
| **Badges** | `https://trophyhouseindore.com/badges/` | Category listing (93 products) | Breadcrumbs, Range overview, Sticky search & 4-way sort, 24/page load more, WhatsApp enquiry CTA, Cross-category nav | `index, follow` |
| **Search** | `https://trophyhouseindore.com/search/` | Instant search across all 526 designs | Omnibox input, category rail tabs, scored keyword match, instant results count, load more | `noindex, follow` |
| **404 Page** | `https://trophyhouseindore.com/404` | Error handler for invalid routes | "This page has left the podium", Logo, Back to Home CTA, Search CTA | `noindex, nofollow` |

---

## 2. Product Detail Routes by Category

All 526 individual product URLs follow the pattern `/{category-slug}/{product-slug}/`.

### 2.1 Wood Trophies (186 Product Routes)
Sample subset of verified active routes:
- `/wood-trophies/3001-ch-2-flower-with-abs-8-plate/`
- `/wood-trophies/3002-ch-2-flower-with-metal-oval-plate/`
- `/wood-trophies/3003-white-black-board-bg-star/`
- `/wood-trophies/3004-white-black-board-bg-star/`
- `/wood-trophies/3005-hanging-oval/`
- `/wood-trophies/3006-btc-damroo/`
- `/wood-trophies/3007-btc-sq-2-box/`
- `/wood-trophies/3008-btc-rt-2-box/`
- `/wood-trophies/3009-btc-kk-triangle/`
- `/wood-trophies/3010-btc-kk-cone/`
- ... through Model 3186.

### 2.2 Acrylic Trophies (51 Product Routes)
Sample subset:
- `/acrylic-trophies/4001-ficci-flo/`
- `/acrylic-trophies/4002-leap26/`
- `/acrylic-trophies/4003-blood-drop/`
- `/acrylic-trophies/4004-rise/`
- `/acrylic-trophies/4005-boat/`
- ... through Model 4051.

### 2.3 ABS Trophies (109 Product Routes)
Sample subset:
- `/abs-trophies/5001-round-blue/`
- `/abs-trophies/5002-oval-crown/`
- `/abs-trophies/5003-crown-frame/`
- `/abs-trophies/5004-oval-rose/`
- `/abs-trophies/5005-hexa-red/`
- ... through Model 5109.

### 2.4 Metal Trophies (59 Product Routes)
Sample subset:
- `/metal-trophies/6001-metal-cup-2406-premium-silver/`
- `/metal-trophies/6002-metal-cup-2406-premium-gold/`
- `/metal-trophies/6003-metal-cup-2408/`
- `/metal-trophies/6004-metal-cup-2408-gold-silver/`
- `/metal-trophies/6005-metal-cup-006/`
- ... through Model 6059.

### 2.5 Medals (28 Product Routes)
Sample subset:
- `/medals/7001/`
- `/medals/7002/`
- `/medals/7005/`
- `/medals/7006/`
- ... through Model 7028.

### 2.6 Badges (93 Product Routes)
Sample subset:
- `/badges/8001/`
- `/badges/8002/`
- `/badges/8003/`
- `/badges/8004/`
- ... through Model 8093.

---

## 3. Static & System Files Inventory

| Path | Format | Status | Role |
| :--- | :--- | :---: | :--- |
| `/robots.txt` | `text/plain` | 200 | Directs crawlers, references sitemap |
| `/sitemap.xml` | `application/xml` | 200 | Lists all 534 verified indexable locs |
| `/logo.png` | `image/png` | 200 | Brand mark (200x200) |
| `/icon.png` | `image/png` | 200 | PWA / browser icon (192x192) |
| `/apple-icon.png` | `image/png` | 200 | Apple touch icon (180x180) |
| `/favicon.ico` | `image/x-icon` | Fixed | Multi-resolution favicon icon |
| `/manifest.webmanifest`| `application/manifest+json` | Fixed | PWA manifest declaration |
| `/fonts/shree-eng-0332.woff2` | `font/woff2` | 200 | Tagline brand font |
| `/fonts/shree-eng-0332.woff` | `font/woff` | 200 | Tagline font fallback |

---

## 4. Redirect Rules & Edge Behaviors

1. **Non-trailing-slash to trailing-slash:**
   - Request: `https://trophyhouseindore.com/wood-trophies`
   - Redirect: `301 Moved Permanently` -> `/wood-trophies/`
2. **HTTP to HTTPS:**
   - Request: `http://trophyhouseindore.com/`
   - Redirect: `301 Moved Permanently` -> `https://trophyhouseindore.com/`
3. **WWW to apex domain:**
   - Request: `https://www.trophyhouseindore.com/`
   - Redirect: `301 Moved Permanently` -> `https://trophyhouseindore.com/`
