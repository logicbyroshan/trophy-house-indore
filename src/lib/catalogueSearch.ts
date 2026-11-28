import type { Product } from "@/components/ProductCard";

export interface CatalogueSearchOptions {
  query?: string;
  categorySlug?: string;
  priceBand?: string;
  sort?: string;
}

/**
 * Filters and sorts catalogue products by keyword/model number, category, price range, and sort mode.
 */
export function filterAndSortProducts(
  products: Product[],
  {
    query = "",
    categorySlug = "all",
    priceBand = "all",
    sort = "relevance",
  }: CatalogueSearchOptions
): Product[] {
  let res = products;

  if (categorySlug !== "all") {
    res = res.filter((p) => p.categorySlug === categorySlug);
  }

  if (priceBand !== "all") {
    const band = Number(priceBand);
    res = res.filter((p) => p.priceBand === band);
  }

  const q = query.trim().toLowerCase();
  if (q) {
    const words = q.split(/\s+/);
    res = res.filter((p) => {
      const text = `${p.name ?? ""} ${p.productNo} ${p.category}`.toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }

  const sorted = [...res];
  if (sort === "model") {
    sorted.sort((a, b) => a.productNo - b.productNo);
  } else if (sort === "price-asc") {
    sorted.sort((a, b) => (a.priceBand ?? 99) - (b.priceBand ?? 99));
  } else if (sort === "price-desc") {
    sorted.sort((a, b) => (b.priceBand ?? -1) - (a.priceBand ?? -1));
  } else if (q) {
    sorted.sort((a, b) => {
      const score = (p: Product) => {
        if (String(p.productNo) === q) return 0;
        if ((p.name ?? "").toLowerCase().startsWith(q)) return 1;
        return 2;
      };
      return score(a) - score(b);
    });
  }

  return sorted;
}
