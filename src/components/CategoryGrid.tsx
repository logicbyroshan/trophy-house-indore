"use client";

import React, { useState, useMemo } from "react";
import ProductCard, { Product } from "./ProductCard";
import {
  SearchInput,
  Select,
  FilterPills,
  EmptyState,
  Pagination,
} from "./ui";

const SORT_OPTIONS = [
  { id: "curated", label: "Curated" },
  { id: "price-asc", label: "Range: low to high" },
  { id: "price-desc", label: "Range: high to low" },
  { id: "model", label: "Model number" },
];

const BAND_OPTIONS = [
  { id: "all", label: "All ranges" },
  { id: "1", label: "Entry range" },
  { id: "2", label: "Mid range" },
  { id: "3", label: "Upper range" },
  { id: "4", label: "Premium range" },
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
  const [tagFilter, setTagFilter] = useState("all");
  const [bandFilter, setBandFilter] = useState("all");
  const [limit, setLimit] = useState(24);

  const hasPriceBands = useMemo(
    () => products.some((p) => typeof p.priceBand === "number"),
    [products]
  );

  const availableBandOptions = useMemo(() => {
    if (!hasPriceBands) return [];
    const present = new Set(
      products
        .map((p) => p.priceBand)
        .filter((b): b is number => typeof b === "number")
    );
    return BAND_OPTIONS.filter(
      (opt) => opt.id === "all" || present.has(Number(opt.id))
    );
  }, [products, hasPriceBands]);

  const filterPills = useMemo(() => {
    const popularCount = products.filter((p) => p.bestSeller).length;
    const featuredCount = products.filter((p) => p.featured).length;
    const newCount = products.filter((p) => p.newArrival).length;

    const pills = [{ id: "all", label: "All designs", count: products.length }];
    if (popularCount > 0)
      pills.push({ id: "popular", label: "Popular", count: popularCount });
    if (featuredCount > 0)
      pills.push({ id: "featured", label: "Featured", count: featuredCount });
    if (newCount > 0)
      pills.push({ id: "new", label: "New arrivals", count: newCount });
    return pills;
  }, [products]);

  const filteredProducts = useMemo(() => {
    let res = products;

    if (tagFilter === "popular") res = res.filter((p) => p.bestSeller);
    else if (tagFilter === "featured") res = res.filter((p) => p.featured);
    else if (tagFilter === "new") res = res.filter((p) => p.newArrival);

    if (bandFilter !== "all") {
      const targetBand = Number(bandFilter);
      res = res.filter((p) => p.priceBand === targetBand);
    }

    const q = query.trim().toLowerCase();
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
  }, [products, query, sort, tagFilter, bandFilter]);

  const displayed = filteredProducts.slice(0, limit);
  const hasActiveFilters =
    Boolean(query.trim()) || tagFilter !== "all" || bandFilter !== "all";

  const resetAll = () => {
    setQuery("");
    setTagFilter("all");
    setBandFilter("all");
    setSort("curated");
    setLimit(24);
  };

  return (
    <>
      {/* Sticky Architectural Discovery Toolbar */}
      <div className="sticky top-[var(--header-h,92px)] z-30 -mx-4 mb-8 border-y border-line bg-bg/94 px-4 py-3.5 shadow-sm backdrop-blur-xl sm:-mx-6 sm:px-6 md:mx-0 md:rounded-xl md:border md:px-5 [@media(max-height:500px)]:static">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <SearchInput
            value={query}
            onValueChange={(val) => {
              setQuery(val);
              setLimit(24);
            }}
            placeholder={`Search in ${categoryTitle.toLowerCase()} by name or model…`}
            label={`Search within ${categoryTitle}`}
            className="flex-1"
          />

          <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
            {availableBandOptions.length > 2 && (
              <Select
                id="price-range"
                label="Range"
                value={bandFilter}
                onChange={(val) => {
                  setBandFilter(val);
                  setLimit(24);
                }}
                options={availableBandOptions}
                className="flex-1 sm:flex-none"
              />
            )}

            <Select
              id="sort"
              label="Sort"
              value={sort}
              onChange={(val) => {
                setSort(val);
                setLimit(24);
              }}
              options={SORT_OPTIONS}
              className="flex-1 sm:flex-none"
            />
          </div>
        </div>

        {/* Quick-Filter Pills & Results Status */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          {filterPills.length > 1 && (
            <FilterPills
              items={filterPills}
              activeId={tagFilter}
              onSelect={(id) => {
                setTagFilter(id);
                setLimit(24);
              }}
              ariaLabel={`Filter ${categoryTitle}`}
              size="sm"
              className="pb-0"
            />
          )}

          <div className="ml-auto flex items-center gap-3">
            <p
              aria-live="polite"
              className="nums text-xs font-medium text-subtle"
            >
              {filteredProducts.length === products.length
                ? `Showing ${displayed.length} of ${products.length} designs`
                : `${filteredProducts.length} ${
                    filteredProducts.length === 1 ? "match" : "matches"
                  }${query ? ` for “${query}”` : ""}`}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="text-xs font-semibold text-gold-strong transition hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          title={
            query
              ? `No designs match “${query}”`
              : "No designs match these filters"
          }
          description="Try a shorter keyword, widen the price range, or search by model number like 3003. We also manufacture custom pieces to order in our Sanwer Road factory."
          actionLabel="Reset filters"
          onAction={resetAll}
        />
      ) : (
        <>
          <h2 className="sr-only">Designs in {categoryTitle}</h2>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {displayed.map((p, idx) => (
              <ProductCard
                key={`${p.categorySlug}/${p.slug}`}
                product={p}
                priority={idx < 4}
              />
            ))}
          </div>

          <Pagination
            shown={displayed.length}
            total={filteredProducts.length}
            step={24}
            onLoadMore={() => setLimit((prev) => prev + 24)}
          />
        </>
      )}
    </>
  );
}
