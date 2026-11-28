# Trophy House Indore — Official Website Reconstruction

Faithful reconstruction and engineering upgrade of the production web application for **Trophy House Indore** ([trophyhouseindore.com](https://trophyhouseindore.com/)), an award, trophy, medal, and memento manufacturer based in Indore, Madhya Pradesh.

---

## Technology Stack

- **Framework:** Next.js 16 App Router (v16.4.6) with Turbopack & React Server Components
- **UI Library:** React 19.3.0
- **Styling:** Tailwind CSS v3 with CSS custom properties (Light & Dark theme tokens)
- **Asset Storage & Media CDN:** ImageKit.io (`https://ik.imagekit.io/trophyhouseindore/`)
- **Typography:** Playfair Display (Google Serif), Plus Jakarta Sans (Google Sans)
- **Analytics:** Google Analytics 4 (`G-ZSVZ9KB868`)
- **Structured Data:** Schema.org JSON-LD (LocalBusiness, Product, BreadcrumbList, WebSite)

---

## Getting Started

### Prerequisites

- Node.js >= 18.18.0 (Tested on Node.js v24 LTS)
- npm >= 9.0.0

### Installation

```bash
npm install
```

### Development Server

Run the development server with Turbopack:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### Production Build

Create an optimized static production build:

```bash
npm run build
npm run start
```

---

## Catalogue Architecture

- **Total Designs:** 526 products across 6 categories:
  - Wood Trophies (186 designs)
  - ABS Trophies (109 designs)
  - Badges & Rosettes (93 designs)
  - Metal Trophies & Cups (59 designs)
  - Acrylic Trophies (51 designs)
  - Medals (28 designs)
- **Business Model:** Enquiry-based catalogue pricing via WhatsApp (`+91 80855 77007`) and showroom consultations.

---

## Technical Audit & Performance Summary

- **Lighthouse Desktop:** Performance `98.5–100`, Accessibility `100`, Best Practices `100`, SEO `100`
- **Lighthouse Mobile:** Performance `92.3–99.5`, Accessibility `100`, Best Practices `100`, SEO `100`
- **Core Web Vitals:** Cumulative Layout Shift (CLS) = `0.000` (Zero layout shifts)
- **Security Headers:** Strict-Transport-Security (HSTS), X-Content-Type-Options (`nosniff`), X-Frame-Options (`SAMEORIGIN`), Referrer-Policy, Permissions-Policy, `X-Powered-By` stripped

All design-system specifications and Phase 1–8 technical audit reports are organized in [`docs/`](./docs/):

### Design System & Phase 2–9 Audit Reports
- [`docs/INDEPENDENT_ACCEPTANCE_REPORT.md`](./docs/INDEPENDENT_ACCEPTANCE_REPORT.md)
- [`docs/VERIFIED_METRICS.md`](./docs/VERIFIED_METRICS.md)
- [`docs/OUTSTANDING_ISSUES.md`](./docs/OUTSTANDING_ISSUES.md)
- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md)
- [`docs/COMPONENT_CATALOG.md`](./docs/COMPONENT_CATALOG.md)
- [`docs/REDESIGN_PROGRESS.md`](./docs/REDESIGN_PROGRESS.md)
- [`docs/FINAL_AUDIT_REPORT.md`](./docs/FINAL_AUDIT_REPORT.md)

### Phase 1 Reconstruction & Baseline Audit Reports
- [`docs/PROJECT_DISCOVERY.md`](./docs/PROJECT_DISCOVERY.md)
- [`docs/TECHNOLOGY_STACK.md`](./docs/TECHNOLOGY_STACK.md)
- [`docs/ROUTE_INVENTORY.md`](./docs/ROUTE_INVENTORY.md)
- [`docs/RECONSTRUCTION_REPORT.md`](./docs/RECONSTRUCTION_REPORT.md)
- [`docs/LIGHTHOUSE_BASELINE.md`](./docs/LIGHTHOUSE_BASELINE.md)
- [`docs/PERFORMANCE_AUDIT.md`](./docs/PERFORMANCE_AUDIT.md)
- [`docs/SECURITY_AUDIT.md`](./docs/SECURITY_AUDIT.md)
- [`docs/SEO_AUDIT.md`](./docs/SEO_AUDIT.md)
- [`docs/ACCESSIBILITY_AUDIT.md`](./docs/ACCESSIBILITY_AUDIT.md)
- [`docs/FUNCTIONAL_TEST_REPORT.md`](./docs/FUNCTIONAL_TEST_REPORT.md)
- [`docs/FINAL_REPORT.md`](./docs/FINAL_REPORT.md)
