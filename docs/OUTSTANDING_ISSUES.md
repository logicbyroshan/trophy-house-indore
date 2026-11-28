# TROPHY HOUSE INDORE — OUTSTANDING ISSUES & LIMITATIONS REGISTER

This register documents every unresolved issue, unverified external dependency, and known limitation identified during the Phase 9 independent audit.

---

## 1. Open Codebase / Tooling Issues

| ID | Severity | Description | Evidence | Recommended Action |
| :--- | :---: | :--- | :--- | :--- |
| **ISS-01** | **Low** | **`npm run lint` exits 1 under Next.js 16** | `package.json` retains `"lint": "next lint"`; running `npm run lint` outputs `Invalid project directory provided, no such directory: ...\lint` because Next.js 16 removed `next lint` and ESLint is not installed. | Migrate `"lint"` script to ESLint 9 flat config + `eslint-config-next` (or remove/replace dead script if approved). |
| **ISS-02** | **Medium** | **Mobile Simulated 4G LCP on `/` and `/wood-trophies/3003-.../` sits at `~3.1s`** | Verified in fresh Phase 9 Lighthouse runs: `/` Mobile `[90, 88]` (`LCP: 3100ms, 3156ms`, `TBT: 225ms, 281ms`); `product_3003` Mobile `[90, 93]` (`LCP: 3137ms, 3122ms`). Desktop is `684–776ms`. | Non-blocking for crisp trophy imagery without over-compression. In production behind an edge CDN + HTTP/2/3 & real mobile 4G/5G networks, monitor real-user CrUX LCP; optionally preconnect/preload responsive AVIF only if needed. |
| **ISS-03** | **Info** | **`package.json` lacks `"type": "module"` causing Node `--test` warning** | `npm test` passes `6/6`, emitting `MODULE_TYPELESS_PACKAGE_JSON` warning when importing `.ts` helpers in Node v24. | Harmless in Node v24; keep Next.js config compatible if touching `package.json`. |

---

## 2. Unverified Infrastructure & External Items (Require Production Host)

| ID | Category | Unverified Item | Risk / Impact | Required Verification Step on Live Deployment |
| :--- | :--- | :--- | :--- | :--- |
| **EXT-01** | **Security** | **Missing `Content-Security-Policy` (CSP) header** | Returns `null` locally; without CSP, XSS defense-in-depth relies solely on React JSX escaping. | Configure Report-Only CSP at reverse proxy / Vercel / Cloudflare edge allowing `'self'`, `https://ik.imagekit.io`, and GA4 (`googletagmanager.com` / `google-analytics.com`), validate inline anti-FOUC script hash/nonce, then enforce. |
| **EXT-02** | **Security** | **HTTPS TLS 1.2/1.3 & HTTP→HTTPS Redirects** | `Strict-Transport-Security` (`preload`) is emitted by `next.config.ts`, but local `http://localhost:3000` cannot test TLS termination or apex-to-HTTPS 301 redirects. | Verify SSL Labs / HSTS preload eligibility (`max-age=63072000; includeSubDomains; preload`) on live `https://trophyhouseindore.com`. |
| **EXT-03** | **Performance** | **Real-User Field Core Web Vitals (CrUX / GA4)** | All Phase 8–9 metrics are local Lighthouse lab measurements. | Monitor Google Search Console Core Web Vitals 28 days post-deploy. |
| **EXT-04** | **Integrations** | **External Third-Party Channels & Complete ImageKit Mirror** | Verified 7 representative ImageKit `HEAD` URLs (`200 OK`) and `wa.me`/`tel:`/`mailto:`/Maps URL formatting, plus GA4 script injection; did not test all 526 external ImageKit URLs individually or live WhatsApp Business / GA4 reception. | Smoke-test GA4 Real-Time view, test WhatsApp enquiry message delivery to `+91 80855 77007`, verify all 3 Indore Google Maps pins, and run a post-deploy crawler across `sitemap.xml` images. |
| **EXT-05** | **Schema / Ops** | **JSON-LD Product `availability` omitted (no inventory system)** | Phase 9 removed unverified `InStock` schema claims because `products.json` carries no stock data (`has_stock_field_in_data: false`). | Keep omitted for enquiry-first catalogue, or connect to real inventory data if online stock tracking is ever introduced. |
