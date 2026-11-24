# Trophy House Indore — Official Website Reconstruction

Faithful reconstruction and engineering upgrade of the production web application for **Trophy House Indore** ([trophyhouseindore.com](https://trophyhouseindore.com/)), an award, trophy, medal, and memento manufacturer based in Indore, Madhya Pradesh.

---

## Technology Stack

- **Framework:** Next.js 16 App Router (v16.4.6) with Turbopack & React Server Components
- **UI Library:** React 19.3.0
- **Styling:** Tailwind CSS v3 with CSS custom properties (Light & Dark theme tokens)
- **Asset Storage & Media CDN:** ImageKit.io (`https://ik.imagekit.io/trophyhouseindore/`)
- **Typography:** Fraunces (Google Variable Serif), Manrope (Google Variable Sans), Shree Lipi 0332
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

- **Lighthouse Desktop:** Performance 97–100, Accessibility 96, Best Practices 100, SEO 100
- **Lighthouse Mobile:** Performance 91–98, Accessibility 96, Best Practices 100, SEO 100
- **Core Web Vitals:** Cumulative Layout Shift (CLS) = 0.000 (Zero layout shifts)
- **Security Headers:** Strict-Transport-Security (HSTS), X-Content-Type-Options (nosniff), X-Frame-Options (SAMEORIGIN), Referrer-Policy, Permissions-Policy

Detailed technical audit reports are located in the repository root:
- [`PROJECT_DISCOVERY.md`](./PROJECT_DISCOVERY.md)
- [`TECHNOLOGY_STACK.md`](./TECHNOLOGY_STACK.md)
- [`ROUTE_INVENTORY.md`](./ROUTE_INVENTORY.md)
- [`RECONSTRUCTION_REPORT.md`](./RECONSTRUCTION_REPORT.md)
- [`LIGHTHOUSE_BASELINE.md`](./LIGHTHOUSE_BASELINE.md)
- [`PERFORMANCE_AUDIT.md`](./PERFORMANCE_AUDIT.md)
- [`SECURITY_AUDIT.md`](./SECURITY_AUDIT.md)
- [`SEO_AUDIT.md`](./SEO_AUDIT.md)
- [`ACCESSIBILITY_AUDIT.md`](./ACCESSIBILITY_AUDIT.md)
- [`FUNCTIONAL_TEST_REPORT.md`](./FUNCTIONAL_TEST_REPORT.md)
- [`FINAL_REPORT.md`](./FINAL_REPORT.md)
