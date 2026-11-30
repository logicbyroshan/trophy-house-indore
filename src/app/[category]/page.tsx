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
import { buildCollectionPageJsonLd } from "@/lib/seo";
import CategoryGrid from "@/components/CategoryGrid";
import ProtectedImage from "@/components/ProtectedImage";
import { Product } from "@/components/ProductCard";
import { Container, Heading } from "@/components/ui";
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
          alt: `${category.title} — Trophy House Indore`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.title} — Trophy House Indore`,
      description: category.description,
      images: [
        `https://ik.imagekit.io/trophyhouseindore/products/${category.featuredImage}?tr=f-auto,q-85,w-1000`,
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

  const collectionJsonLd = buildCollectionPageJsonLd({
    name: `${category.title} — Trophy House Indore`,
    description: category.description,
    url: `${siteConfig.url}/${category.slug}/`,
    items: categoryProducts.slice(0, 12).map((p) => ({
      name: displayName(p),
      url: `${siteConfig.url}/${p.categorySlug}/${p.slug}/`,
      image: productImageUrl(p, { width: 800, quality: 80 }),
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      {/* Editorial Category Showcase Header Band */}
      <section className="ink-band relative overflow-hidden text-on-ink">
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 top-0 h-px opacity-85"
        />
        <Container className="py-8 md:py-11">
          <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow flex items-center gap-2.5 text-gold-bright">
                  <span
                    aria-hidden="true"
                    className="h-px w-7 bg-gradient-to-r from-gold-bright to-gold/30"
                  />
                  Catalogue family
                </p>
                <span className="nums text-xs font-medium text-on-ink-subtle">
                  · {categoryProducts.length} designs
                </span>
              </div>

              <Heading
                as="h1"
                variant="display"
                className="mt-3 text-on-ink"
              >
                {category.title}
              </Heading>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-on-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-bright" />
                  Custom engraving available
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-bright" />
                  Quantity pricing on enquiry
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-bright" />
                  Samples at 3 Indore showrooms
                </span>
              </div>
            </div>

            {/* Featured Category Showcase Product */}
            {featuredSpecimen && (
              <div className="lg:col-span-5">
                <Link
                  href={`/${featuredSpecimen.categorySlug}/${featuredSpecimen.slug}/`}
                  className="card-lift group flex items-stretch overflow-hidden rounded-lg border border-gold/35 bg-surface text-text shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div className="plinth relative aspect-[4/3] w-40 shrink-0 overflow-hidden border-r border-line-soft sm:w-48">
                    <ProtectedImage
                      src={productImageUrl(featuredSpecimen, {
                        width: 440,
                        quality: 85,
                      })}
                      alt={featuredTitle}
                      priority
                      sizes="(max-width: 640px) 160px, 192px"
                      className="object-contain p-2 sm:p-3"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-strong">
                        Featured design
                      </p>
                      <p className="clamp-2 mt-1.5 font-display text-base font-semibold leading-snug text-text transition-colors group-hover:text-gold-strong sm:text-lg">
                        {featuredTitle}
                      </p>
                      <p className="nums mt-1 text-xs text-subtle">
                        Model {featuredSpecimen.productNo}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-strong">
                      <span>View design</span>
                      <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </Container>
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-55"
        />
      </section>

      {/* Product Grid & Sticky Discovery Controls */}
      <Container className="pb-14 pt-4 md:pb-16 md:pt-5">
        <CategoryGrid
          products={categoryProducts}
          categoryTitle={category.title}
        />
      </Container>
    </>
  );
}
