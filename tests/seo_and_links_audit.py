import json
import os
import re
import urllib.error
import urllib.request
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

BASE = os.environ.get("TEST_BASE_URL", "http://127.0.0.1:3000")

KEY_ROUTES = [
    "/",
    "/wood-trophies/",
    "/acrylic-trophies/",
    "/abs-trophies/",
    "/metal-trophies/",
    "/medals/",
    "/badges/",
    "/bulk-corporate-orders/",
    "/trophy-manufacturer-indore/",
    "/corporate-awards-indore/",
    "/sports-trophies-medals-indore/",
    "/certificates/",
    "/mementos-plaques-shields/",
    "/guides/",
    "/guides/buying-trophies-in-indore/",
    "/guides/acrylic-vs-wood-vs-metal-trophies/",
    "/guides/customized-sports-medals-guide/",
    "/guides/corporate-awards-certificate-printing/",
]

VIEWPORTS = [
    (320, 568), (360, 800), (375, 812), (390, 844), (414, 896), (430, 932), (480, 853),
    (600, 960), (768, 1024), (820, 1180), (1024, 768),
    (1280, 800), (1366, 768), (1440, 900), (1600, 900), (1920, 1080),
]

failures = []
discovered_internal_links = set()

# 1. Verify sitemap.xml and robots.txt
sitemap_xml = urllib.request.urlopen(f"{BASE}/sitemap.xml").read().decode("utf-8")
locs = re.findall(r"<loc>(.*?)</loc>", sitemap_xml)
if len(locs) != 544 or len(set(locs)) != 544:
    failures.append(f"sitemap.xml expected 544 unique URLs, got {len(locs)}")
if not all(u.endswith("/") for u in locs):
    failures.append("sitemap.xml contains URL without trailing slash")

sample_products = [
    [u for u in locs if "/3003-" in u][0].replace("https://trophyhouseindore.com", ""),
    [u for u in locs if "/6009-" in u][0].replace("https://trophyhouseindore.com", ""),
]
AUDITED_ROUTES = KEY_ROUTES + sample_products

robots_txt = urllib.request.urlopen(f"{BASE}/robots.txt").read().decode("utf-8")
if "Disallow: /search/" not in robots_txt or "Disallow: /api/" not in robots_txt:
    failures.append("robots.txt missing /search/ or /api/ Disallow rule")

# 2. Verify Security & Caching Headers on /, image, and font
for path in ["/", "/images/hero-awards.webp", "/fonts/shree-eng-0332.woff2"]:
    with urllib.request.urlopen(BASE + path) as r:
        hdrs = {k.lower(): v for k, v in r.info().items()}
        for req_hdr in [
            "content-security-policy",
            "strict-transport-security",
            "x-content-type-options",
            "x-frame-options",
            "referrer-policy",
            "permissions-policy",
        ]:
            if req_hdr not in hdrs:
                failures.append(f"{path}: missing security header {req_hdr}")
        if "x-powered-by" in hdrs:
            failures.append(f"{path}: X-Powered-By header should be disabled")
        if path.startswith(("/images/", "/fonts/")) and "immutable" not in hdrs.get("cache-control", ""):
            failures.append(f"{path}: missing immutable Cache-Control")

# 3. Audit HTML, Landmarks, Metadata, Canonical, Duplicate-free JSON-LD, Accessibility, Images, Links
titles = {}
descriptions = {}

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1280, "height": 800})

    for route in AUDITED_ROUTES:
        resp = page.goto(BASE + route, wait_until="networkidle")
        if not resp or resp.status != 200:
            failures.append(f"{route}: HTTP {resp.status if resp else None}")
            continue

        title = page.title().strip()
        desc = (page.locator('meta[name="description"]').first.get_attribute("content") or "").strip() if page.locator('meta[name="description"]').count() else ""
        canon = (page.locator('link[rel="canonical"]').first.get_attribute("href") or "").strip() if page.locator('link[rel="canonical"]').count() else ""

        if not title or title in titles:
            failures.append(f"{route}: missing or duplicate title -> {title}")
        titles[title] = route
        if not desc or desc in descriptions:
            failures.append(f"{route}: missing or duplicate meta description")
        descriptions[desc] = route
        if not canon.endswith("/"):
            failures.append(f"{route}: canonical lacks trailing slash -> {canon}")

        dom_audit = page.evaluate("""() => {
            const lang = document.documentElement.getAttribute('lang');
            const h1s = document.querySelectorAll('h1').length;
            const hasHeader = !!document.querySelector('header');
            const hasMain = !!document.querySelector('main#main');
            const hasFooter = !!document.querySelector('footer');
            const brokenImgs = Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).map(i => i.src);
            const missingAlt = Array.from(document.images).filter(i => i.getAttribute('alt') === null).length;
            const links = Array.from(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href') || '');
            const emptyButtons = Array.from(document.querySelectorAll('button')).filter(b => {
                const text = (b.innerText || '').trim();
                const aria = (b.getAttribute('aria-label') || '').trim();
                const labelledBy = b.getAttribute('aria-labelledby');
                return !text && !aria && !labelledBy;
            }).length;
            return { lang, h1s, hasHeader, hasMain, hasFooter, brokenImgs, missingAlt, links, emptyButtons };
        }""")

        if dom_audit["lang"] != "en":
            failures.append(f"{route}: expected html lang='en', got {dom_audit['lang']}")
        if dom_audit["h1s"] != 1:
            failures.append(f"{route}: expected 1 <h1>, got {dom_audit['h1s']}")
        if not (dom_audit["hasHeader"] and dom_audit["hasMain"] and dom_audit["hasFooter"]):
            failures.append(f"{route}: missing required landmarks (header/main#main/footer)")
        if dom_audit["brokenImgs"]:
            failures.append(f"{route}: broken images {dom_audit['brokenImgs']}")
        if dom_audit["missingAlt"] > 0:
            failures.append(f"{route}: images missing alt attribute: {dom_audit['missingAlt']}")
        if dom_audit["emptyButtons"] > 0:
            failures.append(f"{route}: buttons missing accessible name: {dom_audit['emptyButtons']}")

        for raw_href in dom_audit["links"]:
            if not raw_href or raw_href.startswith(("#", "mailto:", "tel:")):
                continue
            if raw_href.startswith("/"):
                discovered_internal_links.add(raw_href.split("#")[0] or "/")
            elif raw_href.startswith("https://trophyhouseindore.com"):
                discovered_internal_links.add(urlparse(raw_href).path or "/")

        # JSON-LD validation
        ld_scripts = page.locator('script[type="application/ld+json"]')
        types_here = []
        for idx in range(ld_scripts.count()):
            parsed = json.loads(ld_scripts.nth(idx).inner_text())
            t = parsed.get("@type")
            types_here.append(t)
            if t == "Product" and "offers" in parsed and "price" not in parsed["offers"]:
                failures.append(f"{route}: Product schema has Offer without price")
        if len(types_here) != len(set(types_here)):
            failures.append(f"{route}: duplicate JSON-LD @type detected: {types_here}")

    # Verify /search/ noindex
    page.goto(BASE + "/search/", wait_until="networkidle")
    robots_meta = page.locator('meta[name="robots"]').first.get_attribute("content") or ""
    if "noindex" not in robots_meta.lower():
        failures.append(f"/search/: missing noindex directive ({robots_meta})")

    # 4. Responsive Viewport Matrix across core templates
    VP_ROUTES = ["/", "/wood-trophies/", sample_products[0], "/trophy-manufacturer-indore/", "/guides/buying-trophies-in-indore/", "/bulk-corporate-orders/"]
    for route in VP_ROUTES:
        for w, h in VIEWPORTS:
            page.set_viewport_size({"width": w, "height": h})
            page.goto(BASE + route, wait_until="domcontentloaded")
            page.wait_for_timeout(80)
            overflow = page.evaluate("() => document.documentElement.scrollWidth > document.documentElement.clientWidth")
            if overflow:
                failures.append(f"Horizontal overflow at {w}x{h} on {route}")

    browser.close()

# 5. Exhaustive internal link status check (all unique links discovered across all 20 templates)
class NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

opener = urllib.request.build_opener(NoRedirectHandler)
checked_links = 0
for link_path in sorted(discovered_internal_links):
    checked_links += 1
    try:
        with opener.open(BASE + link_path) as resp:
            if resp.status != 200:
                failures.append(f"Broken or non-200 internal link: {link_path} -> HTTP {resp.status}")
    except urllib.error.HTTPError as e:
        failures.append(f"Internal link HTTP error / redirect ({e.code}): {link_path}")
    except Exception as e:
        failures.append(f"Internal link failed: {link_path} -> {e}")

print(f"AUDITED_TEMPLATES={len(AUDITED_ROUTES)}")
print(f"INTERNAL_LINKS_CHECKED={checked_links}")
print(f"VIEWPORT_CASES={len(VP_ROUTES) * len(VIEWPORTS)}")

if failures:
    print("FAILURES:")
    for f in failures:
        print(" -", f)
    raise SystemExit(1)

print("ALL_SEO_LINK_LANDMARK_SECURITY_VIEWPORT_CHECKS_PASSED")
