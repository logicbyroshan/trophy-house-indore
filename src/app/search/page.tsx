import React from "react";
import type { Metadata } from "next";
import productsData from "@/data/products.json";
import { CATEGORIES } from "@/data/categories";
import { siteConfig } from "@/data/siteConfig";
import Breadcrumbs from "@/components/Breadcrumbs";
import SearchClient from "@/components/SearchClient";
import { Product } from "@/components/ProductCard";
import { Container, Heading } from "@/components/ui";

const allProducts = productsData as Product[];

export const metadata: Metadata = {
  title: "Search 526 Designs",
  description:
    "Search trophies, medals, badges and mementoes across all six Trophy House Indore categories. Filter by material or keyword.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `${siteConfig.url}/search/`,
  },
};

export default function SearchPage() {
  return (
    <>
      {/* Editorial Catalogue Search Header */}
      <section className="relative overflow-hidden border-b border-line bg-bg-alt">
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 top-0 h-px opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(212,175,55,0.22) 0%, transparent 72%)",
          }}
        />
        <Container className="relative py-8 md:py-11">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Search" }]}
          />
          <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow flex items-center gap-2.5 text-gold-strong">
                  <span
                    aria-hidden="true"
                    className="h-px w-7 bg-gradient-to-r from-gold to-gold-strong/40"
                  />
                  Full catalogue
                </p>
                <span className="nums text-xs font-medium text-subtle">
                  · {allProducts.length} designs · {CATEGORIES.length} families
                </span>
              </div>
              <Heading as="h1" variant="h1" className="mt-3">
                Search the catalogue
              </Heading>
              <p className="mt-2.5 max-w-2xl text-body-lg text-muted">
                Search {allProducts.length} designs across wood, acrylic, ABS,
                metal, medals and badges by name, style, category or model
                number.
              </p>
            </div>
            <p className="hidden text-xs text-subtle md:block">
              Tip: press{" "}
              <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px] font-semibold text-text shadow-sm">
                /
              </kbd>{" "}
              to jump to search
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-8 md:py-10">
        <SearchClient products={allProducts} categories={CATEGORIES} />
      </Container>
    </>
  );
}
