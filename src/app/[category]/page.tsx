import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import productsData from "@/data/products.json";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { siteConfig } from "@/data/siteConfig";
import Breadcrumbs from "@/components/Breadcrumbs";
import CategoryGrid from "@/components/CategoryGrid";
import { Product } from "@/components/ProductCard";

const allProducts = productsData as Product[];

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({
    category: c.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  const url = `${siteConfig.url}/${category.slug}/`;

  return {
    title: `${category.title} (${category.count} Designs)`,
    description: category.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${category.title} — Trophy House Indore`,
      description: category.description,
      url,
      images: [
        {
          url: `https://ik.imagekit.io/trophyhouseindore/products/${category.featuredImage}?tr=f-auto,q-85,w-1000`,
          width: 1000,
          height: 1000,
          alt: category.title,
        },
      ],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const categoryProducts = allProducts.filter(
    (p) => p.categorySlug === category.slug
  );

  return (
    <>
      {/* Category Header Hero */}
      <div className="border-b border-line bg-bg-alt">
        <div className="mx-auto max-w-shell px-4 py-8 md:px-6 md:py-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: category.title },
            ]}
          />
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-semibold leading-tight text-text">
                {category.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {category.description}
              </p>
            </div>
            <span className="nums rounded-full border border-line bg-surface px-3 py-1 text-xs text-subtle">
              {categoryProducts.length} designs
            </span>
          </div>
        </div>
      </div>

      {/* Product Grid & Controls */}
      <div className="mx-auto max-w-shell px-4 py-8 md:px-6 md:py-10">
        <CategoryGrid
          products={categoryProducts}
          categoryTitle={category.title}
        />
      </div>
    </>
  );
}
