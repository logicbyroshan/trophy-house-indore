"""
Trophy House Indore — End-to-End Functional & Regression Test Suite (Playwright)

Run against a running production server (`npx next start -p 3000`):
    python tests/e2e_regression.py
"""
import sys
import urllib.parse
from playwright.sync_api import sync_playwright

BASE = "http://localhost:3000"


def run_suite():
    failures = []

    def check(name: str, condition: bool, detail: str = ""):
        status = "PASS" if condition else "FAIL"
        print(f"  [{status}] {name}" + (f" — {detail}" if detail else ""))
        if not condition:
            failures.append(f"{name}: {detail}")

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        ctx = browser.new_context(
            viewport={"width": 1440, "height": 900},
            permissions=["clipboard-read", "clipboard-write"],
        )
        page = ctx.new_page()

        console_errors = []
        hydration_warnings = []

        def on_console(msg):
            txt = msg.text
            if "hydrat" in txt.lower() or "did not match" in txt.lower():
                hydration_warnings.append(f"[{page.url}] {txt}")
            if msg.type == "error" and "404" not in txt and "non-existent" not in page.url:
                console_errors.append(f"[{page.url}] {txt}")

        page.on("console", on_console)

        # 1. Global Navigation & Breadcrumbs
        print("\n1. Global Navigation & SEO Endpoints")
        page.goto(BASE + "/", wait_until="networkidle")
        page.locator('header nav[aria-label="Product categories"]').first.get_by_role("link", name="Metal Trophies").click()
        page.wait_for_url("**/metal-trophies/")
        active_nav = page.locator('header nav a[aria-current="page"]').first.inner_text().strip()
        check("Desktop nav highlights active category", active_nav == "Metal Trophies", active_nav)

        no_cat_bc = page.locator('nav[aria-label="Breadcrumb"]').count() == 0
        page.locator('header a[aria-label*="Home"]').click()
        page.wait_for_url(BASE + "/")
        check("Category page omits breadcrumbs and header logo returns home", no_cat_bc and page.url.rstrip("/") == BASE)

        sm = ctx.request.get(BASE + "/sitemap.xml")
        rb = ctx.request.get(BASE + "/robots.txt")
        check("sitemap.xml returns 200 with 544 URLs", sm.status == 200 and sm.text().count("<loc>") == 544, f"loc_count={sm.text().count('<loc>')}")
        check("robots.txt disallows /search/", rb.status == 200 and "Disallow: /search/" in rb.text())
        for seo_path in ["/trophy-manufacturer-indore/", "/guides/", "/guides/buying-trophies-in-indore/"]:
            resp = ctx.request.get(BASE + seo_path)
            check(f"SEO landing/guide route loads: {seo_path}", resp.status == 200, f"status={resp.status}")

        # 2. Dual ThemeToggle Sync (Regression Test for Tablet Header + Drawer)
        print("\n2. Dual Theme Toggle Synchronization & System Preference")
        page.set_viewport_size({"width": 768, "height": 1024})
        page.goto(BASE + "/", wait_until="networkidle")
        page.evaluate("() => { localStorage.setItem('th-theme', 'light'); document.documentElement.dataset.theme = 'light'; }")
        page.reload(wait_until="networkidle")
        before_lbl = page.locator('header button[aria-label*="Switch to"]').first.get_attribute("aria-label")
        page.get_by_role("button", name="Open menu").click()
        page.wait_for_timeout(150)
        page.locator('[aria-label="Navigation menu"] button[aria-label*="Switch to"]').click()
        page.wait_for_timeout(150)
        page.keyboard.press("Escape")
        page.wait_for_timeout(150)
        after_lbl = page.locator('header button[aria-label*="Switch to"]').first.get_attribute("aria-label")
        check("Header ThemeToggle stays synced with Drawer ThemeToggle", before_lbl != after_lbl, f"{before_lbl} -> {after_lbl}")

        dark_ctx = browser.new_context(viewport={"width": 1440, "height": 900}, color_scheme="dark")
        dark_page = dark_ctx.new_page()
        dark_page.goto(BASE + "/", wait_until="networkidle")
        sys_dark = dark_page.evaluate("() => document.documentElement.dataset.theme")
        dark_page.locator('header button[aria-label*="Switch to light"]').first.click()
        dark_page.reload(wait_until="networkidle")
        reloaded_light = dark_page.evaluate("() => document.documentElement.dataset.theme")
        dark_ctx.close()
        check("System dark preference respected on fresh load", sys_dark == "dark", sys_dark)
        check("Manual theme selection persists across reload", reloaded_light == "light", reloaded_light)

        # 3. Category Discovery, Filtering, Sorting & Pagination
        print("\n3. Category Discovery & Filtering")
        page.set_viewport_size({"width": 1440, "height": 900})
        page.goto(BASE + "/wood-trophies/", wait_until="networkidle")
        page.locator("#sort").click()
        page.get_by_role("option", name="Model number").click()
        page.wait_for_timeout(150)
        first_grid_card = page.locator('h2:has-text("Designs in Wood Trophies") + div a[href^="/wood-trophies/"]').first.inner_text()
        check("Sort by model ascending ranks Model 3001 first", "3001" in first_grid_card, first_grid_card.replace("\n", " "))

        page.locator('[aria-label="Filter Wood Trophies"] button').nth(1).click()
        page.wait_for_timeout(120)
        pop_status = page.locator('[aria-live="polite"]').first.inner_text()
        check("Popular pill filters to exact 27 matches", "27 matches" in pop_status, pop_status)

        page.get_by_role("button", name="Reset").click()
        page.wait_for_timeout(120)
        initial_cards = page.locator('h2:has-text("Designs in Wood Trophies") + div a[href^="/wood-trophies/"]').count()
        load_more_btns = page.get_by_role("button", name="Load 24 more designs").count()
        page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        page.wait_for_timeout(350)
        lazy_cards = page.locator('h2:has-text("Designs in Wood Trophies") + div a[href^="/wood-trophies/"]').count()
        check("Lazy scroll appends cards past initial 24 without Load More button", load_more_btns == 0 and initial_cards == 24 and lazy_cards >= 48, f"initial={initial_cards}, afterScroll={lazy_cards}")

        # 4. Product Detail Conversion Funnel & Lightbox
        print("\n4. Product Detail Experience")
        page.goto(BASE + "/wood-trophies/3003-white-black-board-bg-star/", wait_until="networkidle")
        sz_btn = page.locator('[aria-label="Select trophy size"] button').nth(1)
        sz_label = sz_btn.inner_text().strip()
        sz_btn.click()
        page.get_by_role("button", name="50–200 pcs").click()
        page.wait_for_timeout(120)
        wa_href = urllib.parse.unquote(page.locator('main a[href*="wa.me"]').first.get_attribute("href") or "")
        check("WhatsApp enquiry dynamically includes selected size & qty", (sz_label in wa_href) and ("50–200 pcs" in wa_href))

        page.get_by_role("button", name="Copy #").click()
        page.wait_for_timeout(150)
        clip_model = page.evaluate("() => navigator.clipboard.readText()")
        check("Copy # copies model number to clipboard", "3003" in clip_model, clip_model)

        page.get_by_role("button", name="Inspect White/Black Board BG Star in full view").click()
        page.wait_for_timeout(200)
        page.get_by_role("button", name="Zoom detail (1.45×)").click()
        page.wait_for_timeout(150)
        zoomed = page.get_by_role("button", name="Reset zoom (1×)").is_visible()
        page.keyboard.press("Escape")
        page.wait_for_timeout(150)
        check("Lightbox opens, zooms 1.45×, and closes on Escape", zoomed and page.locator('[role="dialog"]').count() == 0)

        # 5. Full Catalogue Search
        print("\n5. Full Catalogue Search")
        page.goto(BASE + "/search/?q=star", wait_until="networkidle")
        page.wait_for_timeout(200)
        check("URL ?q=star hydrates search input", page.locator('input[type="search"]').input_value() == "star")
        page.get_by_role("button", name="Clear all filters").click()
        page.wait_for_timeout(120)
        page.keyboard.press("/")
        check("Keyboard '/' focuses search input", page.evaluate("() => document.activeElement?.getAttribute('type') === 'search'"))
        page.locator('input[type="search"]').fill("3003")
        page.wait_for_timeout(120)
        first_res = page.locator('main .grid a[href^="/"]').first.inner_text()
        check("Exact model search ranks #3003 first & syncs URL", ("3003" in first_res) and ("q=3003" in page.url))

        # Regression: shared model number 3089 renders both distinct variants with 0 duplicate-key errors
        page.locator('input[type="search"]').fill("3089")
        page.wait_for_timeout(120)
        cards_3089 = page.locator('main .grid a[href^="/"]').count()
        check("Shared model #3089 renders both distinct variants cleanly", cards_3089 == 2, f"cards={cards_3089}")

        # 6. Bulk & Corporate Quote Builder
        print("\n6. Bulk & Corporate Quote Builder")
        page.goto(BASE + "/bulk-corporate-orders/", wait_until="networkidle")
        page.get_by_role("button", name="Medals", exact=True).click()
        page.get_by_role("button", name="Wood Trophies", exact=True).click()
        check("Cannot deselect last active award family", page.get_by_role("button", name="Wood Trophies", exact=True).get_attribute("aria-pressed") == "true")
        page.locator('[role="switch"]').click()
        page.get_by_role("button", name="Copy Enquiry Summary").click()
        page.wait_for_timeout(150)
        clip_bulk = page.evaluate("() => navigator.clipboard.readText()")
        check("Bulk builder switch & Copy Summary update clipboard", "Custom Engraving / Logo: No" in clip_bulk)

        # 7. Error Handling & CDN Outage Graceful Fallback
        print("\n7. Error States & Edge Cases")
        r1 = page.goto(BASE + "/invalid-category/", wait_until="domcontentloaded")
        r2 = page.goto(BASE + "/wood-trophies/non-existent-9999/", wait_until="domcontentloaded")
        r3 = page.goto(BASE + "/medals/3003-white-black-board-bg-star/", wait_until="domcontentloaded")
        check("Invalid category, invalid product, and mismatched category return HTTP 404", (r1.status, r2.status, r3.status) == (404, 404, 404))

        cdn_ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        cdn_page = cdn_ctx.new_page()
        cdn_page.route("**/ik.imagekit.io/**", lambda route: route.abort())
        cdn_page.goto(BASE + "/wood-trophies/3003-white-black-board-bg-star/", wait_until="networkidle")
        cdn_page.wait_for_timeout(300)
        fallbacks = cdn_page.locator('[data-img-fallback="true"]').count()
        broken_imgs = cdn_page.evaluate("() => Array.from(document.querySelectorAll('img')).filter(i => i.naturalWidth === 0).length")
        cdn_ctx.close()
        check("ImageKit CDN outage renders graceful fallback with 0 broken img tags", fallbacks >= 5 and broken_imgs == 0, f"fallbacks={fallbacks}, broken={broken_imgs}")

        check("Zero console errors across entire suite", len(console_errors) == 0, str(console_errors[:3]))
        check("Zero React hydration warnings", len(hydration_warnings) == 0, str(hydration_warnings[:3]))

        browser.close()

    print(f"\n=== E2E REGRESSION SUMMARY: {len(failures)} failures ===")
    if failures:
        sys.exit(1)


if __name__ == "__main__":
    run_suite()
