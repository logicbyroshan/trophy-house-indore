"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { filterAndSortProducts } from "@/lib/catalogueSearch";
import { useInfiniteLazyGrid } from "@/lib/useInfiniteLazyGrid";
import ProductCard, { Product } from "./ProductCard";
import { Category } from "@/data/categories";
import {
  SearchInput,
  Select,
  FilterPills,
  EmptyState,
} from "./ui";

const QUICK_TERMS = ["Star", "Cup", "Shield", "Certificate", "Medal", "3003"];

const SORT_OPTIONS = [
  { id: "relevance", label: "Relevance" },
  { id: "model", label: "Model number" },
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
  const [sort, setSort] = useState("relevance");
  const [hydrated, setHydrated] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Hydrate initial ?q= on client mount (preserves static prerendering)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramQ = params.get("q");
      if (paramQ) {
        setQuery(paramQ);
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
        sort,
      }),
    [products, query, categoryFilter, sort]
  );

  const { visibleCount, hasMore, sentinelRef } = useInfiniteLazyGrid({
    totalCount: filteredProducts.length,
    resetKey: `${query}|${categoryFilter}|${sort}`,
    batchSize: 24,
  });

  const displayed = filteredProducts.slice(0, visibleCount);
  const hasActiveFilters = Boolean(query.trim()) || categoryFilter !== "all";
  const activeCategoryLabel = categories.find(
    (c) => c.slug === categoryFilter
  )?.title;

  const handleReset = () => {
    setQuery("");
    setCategoryFilter("all");
    setSort("relevance");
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
            onValueChange={setQuery}
            onClear={() => inputRef.current?.focus()}
            placeholder="Try “star”, “shield”, “medal” or a model number…"
            label="Search the full catalogue"
            className="flex-1"
          />
          <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
            <Select
              id="search-sort"
              label="Sort"
              value={sort}
              onChange={setSort}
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
                onClick={() => setQuery(term)}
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
        onSelect={setCategoryFilter}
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
          description="Try a single word like “star”, “cup” or “board”, or send us a reference photo on WhatsApp — we manufacture custom pieces to order."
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

          {hasMore && (
            <div
              ref={sentinelRef}
              aria-hidden="true"
              className="h-12 w-full"
            />
          )}
        </>
      )}
    </div>
  );
}
