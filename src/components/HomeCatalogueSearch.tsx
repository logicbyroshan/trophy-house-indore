"use client";

import React, { useMemo, useRef, useState } from "react";
import { filterAndSortProducts } from "@/lib/catalogueSearch";
import ProductCard, { Product } from "./ProductCard";
import {
  EmptyState,
  Pagination,
  SearchInput,
  SectionHeader,
} from "./ui";

interface HomeCatalogueSearchProps {
  allProducts: Product[];
  featuredPieces: Product[];
}

/**
 * Bottom homepage product showcase with integrated live search across all 526 catalogue designs.
 */
export default function HomeCatalogueSearch({
  allProducts,
  featuredPieces,
}: HomeCatalogueSearchProps) {
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(12);
  const inputRef = useRef<HTMLInputElement>(null);

  const isSearching = query.trim().length > 0;

  const matches = useMemo(() => {
    if (!isSearching) return featuredPieces;
    return filterAndSortProducts(allProducts, { query, sort: "relevance" });
  }, [allProducts, featuredPieces, isSearching, query]);

  const displayed = isSearching ? matches.slice(0, limit) : featuredPieces;

  const handleReset = () => {
    setQuery("");
    setLimit(12);
    inputRef.current?.focus();
  };

  return (
    <div id="catalogue-search">
      <SectionHeader
        eyebrow={isSearching ? "Catalogue search" : "Handpicked"}
        title={isSearching ? "Matching designs" : "Featured pieces"}
      />

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          ref={inputRef}
          id="home-product-search"
          value={query}
          onValueChange={(val) => {
            setQuery(val);
            setLimit(12);
          }}
          onClear={() => inputRef.current?.focus()}
          placeholder="Search all 526 designs by name, category or model # (e.g. 3003)…"
          label="Search all 526 designs"
          className="sm:max-w-lg"
        />

        <p aria-live="polite" className="nums text-xs text-subtle">
          {isSearching
            ? `${matches.length} ${matches.length === 1 ? "match" : "matches"} in ${allProducts.length} designs`
            : `Showing ${featuredPieces.length} featured designs · search all ${allProducts.length}`}
        </p>
      </div>

      {displayed.length === 0 ? (
        <EmptyState
          title="No matching designs found"
          description="Try a shorter keyword like star, cup or medal, or search by model number such as 3003."
          actionLabel="Clear search"
          onAction={handleReset}
          className="mt-8"
        />
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {displayed.map((product) => (
            <ProductCard
              key={`${product.categorySlug}/${product.slug}`}
              product={product}
            />
          ))}
        </div>
      )}

      {isSearching && matches.length > displayed.length && (
        <Pagination
          shown={displayed.length}
          total={matches.length}
          step={12}
          onLoadMore={() => setLimit((prev) => prev + 12)}
        />
      )}
    </div>
  );
}
