import React from "react";
import type { Metadata } from "next";
import productsData from "@/data/products.json";
import { CATEGORIES } from "@/data/categories";
import { siteConfig } from "@/data/siteConfig";
import Breadcrumbs from "@/components/Breadcrumbs";
import SearchClient from "@/components/SearchClient";
import { Product } from "@/components/ProductCard";

const allProducts = productsData as Product[];

export const metadata: Metadata = {
  title: "Search 526 Designs",
  description:
    "Search trophies, medals, badges and mementoes across all six Trophy House Indore categories. Filter by material or keyword.",
  alternates: {
    canonical: `${siteConfig.url}/search/`,
  },
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-shell px-4 py-8 md:px-6 md:py-12">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />
      <div className="mt-4 mb-8">
        <h1 className="font-display text-2xl font-semibold leading-tight text-text">
          Search the catalogue
        </h1>
        <p className="mt-2 text-sm text-muted">
          Search 526 designs across wood, acrylic, ABS, metal, medals and
          badges.
        </p>
      </div>

      <SearchClient products={allProducts} categories={CATEGORIES} />
    </div>
  );
}
