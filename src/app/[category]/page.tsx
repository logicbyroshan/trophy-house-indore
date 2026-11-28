import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import productsData from "@/data/products.json";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import {
  siteConfig,
  displayName,
  productImageUrl,
} from "@/data/siteConfig";
import Breadcrumbs from "@/components/Breadcrumbs";
import CategoryGrid from "@/components/CategoryGrid";
import ProtectedImage from "@/components/ProtectedImage";
import { Product } from "@/components/ProductCard";
import { Badge, Container, Heading } from "@/components/ui";
import { IconArrowRight } from "@/components/Icons";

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

  const featuredSpecimen =
    categoryProducts.find((p) => p.productNo === category.featuredProductNo) ??
    categoryProducts[0];

  const featuredTitle = featuredSpecimen
    ? displayName(featuredSpecimen)
    : category.title;

  return (
    <>
      {/* Editorial Category Showcase Header Band */}
      <section className="relative border-b border-line bg-bg-alt">
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 top-0 h-px opacity-80"
        />
        <Container className="py-8 md:py-12">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: category.title },
            ]}
          />

          <div className="mt-5 grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow flex items-center gap-2.5 text-gold-strong">
                  <span
                    aria-hidden="true"
                    className="h-px w-7 bg-gradient-to-r from-gold to-gold-strong/40"
                  />
                  Catalogue family
                </p>
                <Badge variant="gold" size="xs" className="nums">
                  {categoryProducts.length} designs
                </Badge>
              </div>

              <Heading
                as="h1"
                variant="display"
                className="mt-3 text-text"
              >
                {category.title}
              </Heading>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-subtle">
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                  Custom engraving available
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                  Quantity pricing on enquiry
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                  Samples at 3 Indore showrooms
                </span>
              </div>
            </div>

            {/* Featured Category Specimen Mini-Pedestal (Desktop) */}
            {featuredSpecimen && (
              <div className="hidden lg:col-span-4 lg:block">
                <Link
                  href={`/${featuredSpecimen.categorySlug}/${featuredSpecimen.slug}/`}
                  className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-3.5 shadow-sm transition duration-300 hover:border-line-gold hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div className="plinth relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-line-soft">
                    <ProtectedImage
                      src={productImageUrl(featuredSpecimen, {
                        width: 240,
                        quality: 80,
                      })}
                      alt={featuredTitle}
                      sizes="96px"
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-strong">
                      Featured specimen
                    </p>
                    <p className="clamp-2 mt-1 font-display text-sm font-semibold leading-snug text-text transition-colors group-hover:text-gold-strong">
                      {featuredTitle}
                    </p>
                    <p className="nums mt-1 inline-flex items-center gap-1 text-xs text-subtle">
                      Model {featuredSpecimen.productNo}
                      <IconArrowRight className="h-3 w-3 text-gold-strong transition-transform group-hover:translate-x-0.5" />
                    </p>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Product Grid & Sticky Discovery Controls */}
      <Container className="py-8 md:py-10">
        <CategoryGrid
          products={categoryProducts}
          categoryTitle={category.title}
        />

        {/* Sibling Award Families Discovery Strip */}
        <section
          aria-label="Other award families"
          className="mt-16 border-t border-line pt-10"
        >
          <p className="eyebrow text-subtle">Explore other families</p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.filter((c) => c.slug !== category.slug).map((other) => (
              <Link
                key={other.slug}
                href={`/${other.slug}/`}
                className="group flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-medium text-text shadow-xs transition duration-200 hover:border-line-gold hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span className="truncate transition-colors group-hover:text-gold-strong">
                  {other.title}
                </span>
                <span className="nums shrink-0 text-xs text-subtle">
                  {other.count}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
