"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { filterAndSortProducts } from "@/lib/catalogueSearch";
import ProductCard, { Product } from "./ProductCard";
import { Category } from "@/data/categories";
import {
  SearchInput,
  Select,
  FilterPills,
  EmptyState,
  Pagination,
} from "./ui";

const QUICK_TERMS = ["Star", "Cup", "Shield", "Certificate", "Medal", "3003"];

const SORT_OPTIONS = [
  { id: "relevance", label: "Relevance" },
  { id: "price-asc", label: "Range: low to high" },
  { id: "price-desc", label: "Range: high to low" },
  { id: "model", label: "Model number" },
];

const PRICE_RANGE_OPTIONS = [
  { id: "all", label: "All ranges" },
  { id: "1", label: "Entry range" },
  { id: "2", label: "Mid range" },
  { id: "3", label: "Upper range" },
  { id: "4", label: "Premium range" },
];

interface SearchClientProps {
  products: Product[];
  categories: Category[];
}

export default function SearchClient({
  products,
  categories,
}: SearchClientProps) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sort, setSort] = useState("relevance");
  const [limit, setLimit] = useState(24);
  const [hydrated, setHydrated] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Hydrate initial ?q= on client mount (preserves static prerendering)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramQ = params.get("q");
      if (paramQ) {
        setQuery(paramQ);
        setLimit(24);
      }
    } catch {}
    setHydrated(true);
  }, []);

  // Keep URL ?q= in sync after hydration for shareable searches
  useEffect(() => {
    if (!hydrated) return;
    try {
      const url = new URL(window.location.href);
      const trimmed = query.trim();
      if (trimmed) {
        url.searchParams.set("q", trimmed);
      } else {
        url.searchParams.delete("q");
      }
      window.history.replaceState({}, "", url.toString());
    } catch {}
  }, [query, hydrated]);

  // Keyboard "/" shortcut to focus search omnibox
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        target?.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const categoryPills = useMemo(
    () => [
      { id: "all", label: "All categories", count: products.length },
      ...categories.map((c) => ({
        id: c.slug,
        label: c.title,
        count: c.count,
      })),
    ],
    [categories, products.length]
  );

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        query,
        categorySlug: categoryFilter,
        priceBand: priceRange,
        sort,
      }),
    [products, query, categoryFilter, priceRange, sort]
  );

  const displayed = filteredProducts.slice(0, limit);
  const hasActiveFilters =
    Boolean(query.trim()) || categoryFilter !== "all" || priceRange !== "all";
  const activeCategoryLabel = categories.find(
    (c) => c.slug === categoryFilter
  )?.title;

  const handleReset = () => {
    setQuery("");
    setCategoryFilter("all");
    setPriceRange("all");
    setSort("relevance");
    setLimit(24);
    inputRef.current?.focus();
  };

  return (
    <div>
      {/* Elevated Search Omnibox + Controls */}
      <div className="rounded-xl border border-line bg-surface/95 p-3.5 shadow-sm backdrop-blur-md sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <SearchInput
            ref={inputRef}
            size="lg"
            value={query}
            onValueChange={(val) => {
              setQuery(val);
              setLimit(24);
            }}
            onClear={() => inputRef.current?.focus()}
            placeholder="Try “star”, “shield”, “medal” or a model number…"
            label="Search the full catalogue"
            className="flex-1"
          />
          <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
            <Select
              id="search-price-range"
              label="Range"
              value={priceRange}
              onChange={(val) => {
                setPriceRange(val);
                setLimit(24);
              }}
              options={PRICE_RANGE_OPTIONS}
              className="flex-1 sm:flex-none"
            />
            <Select
              id="search-sort"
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

        {/* Quick Search Suggestion Chips */}
        {!query && (
          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-line-soft pt-3 text-xs">
            <span className="font-medium text-subtle">Popular searches:</span>
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  setLimit(24);
                }}
                className="inline-flex min-h-[36px] items-center rounded-sm border border-line-soft bg-surface-2 px-3.5 py-1.5 font-medium text-muted transition hover:border-line-gold hover:bg-gold-tint hover:text-gold-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {term}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Category Filter Rail */}
      <FilterPills
        items={categoryPills}
        activeId={categoryFilter}
        onSelect={(id) => {
          setCategoryFilter(id);
          setLimit(24);
        }}
        ariaLabel="Filter search by category"
        className="mt-5"
      />

      {/* Live Results Counter */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-line-soft pb-3">
        <h2 className="sr-only">Catalogue search results</h2>
        <p aria-live="polite" className="nums text-sm font-medium text-subtle">
          {hasActiveFilters ? (
            <>
              <span className="font-semibold text-text">
                {filteredProducts.length}
              </span>{" "}
              {filteredProducts.length === 1 ? "design" : "designs"} found
              {query.trim() ? ` for “${query.trim()}”` : ""}
              {activeCategoryLabel ? ` in ${activeCategoryLabel}` : ""}
            </>
          ) : (
            <>
              Browsing all{" "}
              <span className="font-semibold text-text">{products.length}</span>{" "}
              designs
            </>
          )}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-semibold text-gold-strong transition hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Results Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          title="Nothing matched that search"
          description="Try a single word like “star”, “cup” or “board”, broaden your price range, or send us a reference photo on WhatsApp — we manufacture custom pieces to order."
          actionLabel="Reset filters"
          onAction={handleReset}
          className="mt-6"
        />
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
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
    </div>
  );
}
