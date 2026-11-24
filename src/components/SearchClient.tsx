"use client";

import React, { useState, useMemo, useRef } from "react";
import ProductCard, { Product } from "./ProductCard";
import { Category } from "@/data/categories";
import { IconSearch, IconClose } from "./Icons";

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
  const [limit, setLimit] = useState(24);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = useMemo(() => {
    let res = products;

    if (categoryFilter !== "all") {
      res = res.filter((p) => p.categorySlug === categoryFilter);
    }

    const q = query.trim().toLowerCase();
    if (q) {
      res = res.filter((p) => {
        const text = `${p.name ?? ""} ${p.productNo} ${p.category}`.toLowerCase();
        return q.split(/\s+/).every((word) => text.includes(word));
      });
    }

    return res;
  }, [products, query, categoryFilter]);

  const displayed = filteredProducts.slice(0, limit);

  return (
    <div>
      {/* Search Input Box */}
      <div className="relative">
        <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-subtle" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(24);
          }}
          placeholder="Try “star”, “shield”, “medal” or a model number…"
          aria-label="Search the full catalogue"
          className="h-14 w-full rounded-full border border-line bg-surface pl-14 pr-12 text-base text-text shadow-sm placeholder:text-subtle focus:border-line-gold focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setLimit(24);
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-subtle transition hover:bg-surface-2 hover:text-text"
          >
            <IconClose className="h-[18px] w-[18px]" />
          </button>
        )}
      </div>

      {/* Category Pills Rail */}
      <div className="rail mt-4 flex gap-2 overflow-x-auto pb-1">
        {[
          { slug: "all", title: "All categories", count: products.length },
          ...categories,
        ].map((c) => {
          const active = categoryFilter === c.slug;
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => {
                setCategoryFilter(c.slug);
                setLimit(24);
              }}
              aria-pressed={active}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition ${
                active
                  ? "border-transparent bg-ink text-on-ink"
                  : "border-line bg-surface text-muted hover:border-line-gold hover:text-text"
              }`}
            >
              {c.title}
              <span className="nums ml-2 text-xs opacity-60">{c.count}</span>
            </button>
          );
        })}
      </div>

      {/* Live Results Counter */}
      <p aria-live="polite" className="nums mt-6 text-sm text-subtle">
        {query || categoryFilter !== "all"
          ? `${filteredProducts.length} ${
              filteredProducts.length === 1 ? "design" : "designs"
            } found`
          : `Browse all ${products.length} designs, or start typing`}
      </p>

      {/* Results Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-line bg-surface-2 px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-text">
            Nothing matched that
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Try a single word like “star”, “cup” or “board”, or send us a
            reference photo on WhatsApp — we make custom pieces to order.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategoryFilter("all");
              setLimit(24);
            }}
            className="mt-6 inline-flex h-11 items-center rounded-full border border-line bg-surface px-5 text-sm font-semibold text-text transition hover:border-line-gold"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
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
    </div>
  );
}
