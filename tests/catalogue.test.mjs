import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const products = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src", "data", "products.json"), "utf8")
);

const EXPECTED_CATEGORY_COUNTS = {
  "wood-trophies": 186,
  "acrylic-trophies": 51,
  "abs-trophies": 109,
  "metal-trophies": 59,
  medals: 28,
  badges: 93,
};

const FEATURED_PRODUCT_NOS = {
  "wood-trophies": 3003,
  "acrylic-trophies": 4056,
  "abs-trophies": 5002,
  "metal-trophies": 6006,
  medals: 7022,
  badges: 8053,
};

test("catalogue contains all 526 verified products with exact category totals", () => {
  assert.equal(products.length, 526);
  const actualCounts = {};
  for (const p of products) {
    actualCounts[p.categorySlug] = (actualCounts[p.categorySlug] || 0) + 1;
  }
  assert.deepEqual(actualCounts, EXPECTED_CATEGORY_COUNTS);
});

test("every product has unique route slug, numeric productNo, valid image, and valid priceBand", () => {
  const seenRoutes = new Set();

  for (const p of products) {
    assert.equal(typeof p.productNo, "number", `Invalid productNo: ${p.productNo}`);
    assert.ok(p.productNo > 0, `Non-positive productNo: ${p.productNo}`);

    const routeKey = `${p.categorySlug}/${p.slug}`;
    assert.ok(p.slug && typeof p.slug === "string", `Missing slug for #${p.productNo}`);
    assert.ok(!seenRoutes.has(routeKey), `Duplicate route: ${routeKey}`);
    seenRoutes.add(routeKey);

    assert.ok(
      typeof p.image === "string" && p.image.length > 3,
      `Invalid image for #${p.productNo}`
    );
    assert.ok(
      p.priceBand === null ||
        (Number.isInteger(p.priceBand) && p.priceBand >= 1 && p.priceBand <= 4),
      `Invalid priceBand for #${p.productNo}: ${p.priceBand}`
    );
  }
  assert.equal(seenRoutes.size, 526);
});

test("all featured category specimen models exist in their respective categories", () => {
  for (const [slug, productNo] of Object.entries(FEATURED_PRODUCT_NOS)) {
    const match = products.find(
      (p) => p.categorySlug === slug && p.productNo === productNo
    );
    assert.ok(match, `Missing featured specimen #${productNo} in ${slug}`);
  }
});

test("hero model 6009 exists in metal-trophies with sizes", () => {
  const hero = products.find((p) => p.productNo === 6009);
  assert.ok(hero, "Hero model 6009 missing from products.json");
  assert.equal(hero.categorySlug, "metal-trophies");
  assert.ok(Array.isArray(hero.sizes) && hero.sizes.length >= 1);
});

test("siteConfig helpers generate valid WhatsApp URLs, ImageKit transforms, and price labels", async () => {
  const siteConfigMod = await import("../src/data/siteConfig.ts");
  const { whatsappLink, bandLabel, displayName, productImageUrl, siteConfig } =
    siteConfigMod;

  const wa = whatsappLink('Hi Trophy House, Size 10" · 50–200 pcs');
  assert.ok(wa.startsWith(`https://wa.me/${siteConfig.whatsappNumber}?text=`));
  assert.ok(decodeURIComponent(wa).includes('Size 10" · 50–200 pcs'));

  assert.equal(bandLabel(null), "Price on enquiry");
  assert.equal(bandLabel(1), "Entry range (1 of 4)");
  assert.equal(bandLabel(4), "Premium range (4 of 4)");

  assert.equal(displayName({ name: "Star Award", productNo: 3003 }), "Star Award");
  assert.equal(displayName({ name: null, productNo: 7022 }), "Product 7022");

  const imgUrl = productImageUrl({ image: "3003.png" }, { width: 800, quality: 85 });
  assert.equal(
    imgUrl,
    "https://ik.imagekit.io/trophyhouseindore/products/3003.png?tr=f-auto,q-85,w-800"
  );
});

test("categories module exposes all 6 families matching products.json", async () => {
  const categoriesMod = await import("../src/data/categories.ts");
  const { CATEGORIES, getCategoryBySlug } = categoriesMod;

  assert.equal(CATEGORIES.length, 6);
  const totalCount = CATEGORIES.reduce((sum, c) => sum + c.count, 0);
  assert.equal(totalCount, 526);
  assert.equal(getCategoryBySlug("wood-trophies")?.title, "Wood Trophies");
  assert.equal(getCategoryBySlug("non-existent"), undefined);
});
