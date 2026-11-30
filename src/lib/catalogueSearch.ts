import type { Product } from "@/components/ProductCard";

export interface CatalogueSearchOptions {
  query?: string;
  categorySlug?: string;
  sort?: string;
}

/**
 * Filters and sorts catalogue products by keyword/model number, category, and sort mode.
 */
export function filterAndSortProducts(
  products: Product[],
  {
    query = "",
    categorySlug = "all",
    sort = "relevance",
  }: CatalogueSearchOptions
): Product[] {
  let res = products;

  if (categorySlug !== "all") {
    res = res.filter((p) => p.categorySlug === categorySlug);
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
