import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const NEXT_DIR = path.resolve(process.cwd(), ".next");
const CHUNKS_DIR = path.join(NEXT_DIR, "static", "chunks");
const SERVER_APP_DIR = path.join(NEXT_DIR, "server", "app");

if (!fs.existsSync(CHUNKS_DIR)) {
  console.error("Missing .next/static/chunks — run `npm run build` first.");
  process.exit(1);
}

const gzipBytes = (filePath) =>
  zlib.gzipSync(fs.readFileSync(filePath)).length;

// 1. CSS budget (sum of all emitted global/app CSS <= 100 KB gzipped)
const cssFiles = fs
  .readdirSync(CHUNKS_DIR)
  .filter((f) => f.endsWith(".css"))
  .map((f) => ({ name: f, gzipKB: gzipBytes(path.join(CHUNKS_DIR, f)) / 1024 }));
const totalCssKB = cssFiles.reduce((acc, f) => acc + f.gzipKB, 0);

// 2. HTML budgets on key prerendered static templates (<= 60 KB gzipped)
const htmlRoutes = [
  "index.html",
  "wood-trophies.html",
  "trophy-manufacturer-indore.html",
  "guides/buying-trophies-in-indore.html",
  "bulk-corporate-orders.html",
];
const htmlStats = htmlRoutes
  .map((rel) => {
    const fp = path.join(SERVER_APP_DIR, rel);
    if (!fs.existsSync(fp)) return null;
    return { route: rel, gzipKB: gzipBytes(fp) / 1024 };
  })
  .filter(Boolean);

// 3. Initial runtime/app JS chunks budget check from prerendered index.html references
const indexHtml = fs.readFileSync(path.join(SERVER_APP_DIR, "index.html"), "utf8");
const scriptRefs = [...indexHtml.matchAll(/src="\/_next\/static\/chunks\/([^"]+\.js)"/g)].map(
  (m) => m[1]
);
const uniqueHomeScripts = [...new Set(scriptRefs)];
const homeJsGzipKB = uniqueHomeScripts.reduce((acc, f) => {
  const fp = path.join(CHUNKS_DIR, f);
  return acc + (fs.existsSync(fp) ? gzipBytes(fp) / 1024 : 0);
}, 0);

console.log(`CSS_TOTAL_GZIP: ${totalCssKB.toFixed(1)} KB (budget <= 100 KB)`);
console.log(`HOME_1P_JS_GZIP: ${homeJsGzipKB.toFixed(1)} KB across ${uniqueHomeScripts.length} chunks (budget <= 200 KB)`);
for (const h of htmlStats) {
  console.log(`HTML_GZIP ${h.route}: ${h.gzipKB.toFixed(1)} KB`);
}

let failed = false;
if (totalCssKB > 100) {
  console.error(`FAIL: CSS gzipped size ${totalCssKB.toFixed(1)} KB exceeds 100 KB budget`);
  failed = true;
}
if (homeJsGzipKB > 200) {
  console.error(`FAIL: Home 1P JS gzipped size ${homeJsGzipKB.toFixed(1)} KB exceeds 200 KB budget`);
  failed = true;
}
for (const h of htmlStats) {
  if (h.gzipKB > 60) {
    console.error(`FAIL: HTML ${h.route} (${h.gzipKB.toFixed(1)} KB) exceeds 60 KB cap`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("ALL_PERFORMANCE_BUDGETS_PASSED");
