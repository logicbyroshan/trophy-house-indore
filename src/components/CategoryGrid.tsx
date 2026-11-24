"use client";

import React, { useState, useMemo } from "react";
import ProductCard, { Product } from "./ProductCard";
import { IconSearch, IconClose } from "./Icons";

const SORT_OPTIONS = [
  { id: "curated", label: "Curated" },
  { id: "price-asc", label: "Range: low to high" },
  { id: "price-desc", label: "Range: high to low" },
  { id: "model", label: "Model number" },
];

interface CategoryGridProps {
  products: Product[];
  categoryTitle: string;
}

export default function CategoryGrid({
  products,
  categoryTitle,
}: CategoryGridProps) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("curated");
  const [limit, setLimit] = useState(24);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let res = products;

    if (q) {
      res = res.filter((p) => {
        const text = `${p.name ?? ""} ${p.productNo}`.toLowerCase();
        return q.split(/\s+/).every((word) => text.includes(word));
      });
    }

    const priorityScore = (p: Product) =>
      +!p.featured + +!p.bestSeller + +!p.newArrival;

    const sorted = [...res];
    if (sort === "curated") {
      sorted.sort((a, b) => priorityScore(a) - priorityScore(b));
    } else if (sort === "model") {
      sorted.sort((a, b) => a.productNo - b.productNo);
    } else if (sort === "price-asc") {
      sorted.sort((a, b) => (a.priceBand ?? 99) - (b.priceBand ?? 99));
    } else if (sort === "price-desc") {
      sorted.sort((a, b) => (b.priceBand ?? -1) - (a.priceBand ?? -1));
    }

    return sorted;
  }, [products, query, sort]);

  const displayed = filteredProducts.slice(0, limit);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setLimit(24);
  };

  return (
    <>
      {/* Sticky Filter & Sort Bar */}
      <div className="sticky top-[6.6rem] z-30 -mx-4 mb-7 border-y border-line bg-bg/92 px-4 py-3 backdrop-blur-xl md:top-[7.4rem] md:mx-0 md:rounded-lg md:border md:px-4 lg:top-[9.6rem]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search inside category */}
          <div className="relative flex-1">
            <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-subtle" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder={`Search in ${categoryTitle.toLowerCase()}…`}
              aria-label={`Search within ${categoryTitle}`}
              className="h-11 w-full rounded-full border border-line bg-surface pl-11 pr-10 text-sm text-text placeholder:text-subtle focus:border-line-gold focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-subtle transition hover:bg-surface-2 hover:text-text"
              >
                <IconClose className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-3">
            <label
              htmlFor="sort"
              className="sr-only sm:not-sr-only sm:shrink-0 sm:text-xs sm:text-subtle"
            >
              Sort
            </label>
            <select
              id="sort"
              aria-label="Sort designs"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setLimit(24);
              }}
              className="h-11 flex-1 cursor-pointer rounded-full border border-line bg-surface px-4 text-sm text-text focus:border-line-gold focus:outline-none sm:flex-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Counter */}
        <p aria-live="polite" className="nums mt-2.5 text-xs text-subtle">
          {filteredProducts.length === products.length
            ? `Showing ${displayed.length} of ${products.length} designs`
            : `${filteredProducts.length} ${
                filteredProducts.length === 1 ? "match" : "matches"
              } for “${query}”`}
        </p>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-line bg-surface-2 px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-text">
            No designs match “{query}”
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            Try a shorter word, or a model number like 3003. We can also make
            something to order — just ask.
          </p>
          <button
            type="button"
            onClick={() => handleQueryChange("")}
            className="mt-6 inline-flex h-11 items-center rounded-full border border-line bg-surface px-5 text-sm font-semibold text-text transition hover:border-line-gold"
          >
            Clear search
          </button>
        </div>
      ) : (
        <>
          <h2 className="sr-only">Designs in {categoryTitle}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {displayed.map((p, idx) => (
              <ProductCard
                key={p.productNo}
                product={p}
                priority={idx < 4}
              />
            ))}
          </div>

          {/* Load More Button */}
          {limit < filteredProducts.length && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + 24)}
                className="inline-flex h-12 items-center rounded-full border border-line bg-surface px-7 text-sm font-semibold text-text shadow-sm transition hover:border-line-gold hover:bg-surface-2 active:scale-[0.98]"
              >
                Load {Math.min(24, filteredProducts.length - limit)} more
              </button>
              <p className="nums text-xs text-subtle">
                {displayed.length} of {filteredProducts.length}
              </p>
            </div>
          )}
        </>
      )}
    </>
  );
}
