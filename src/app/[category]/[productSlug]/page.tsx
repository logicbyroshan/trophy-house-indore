import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import productsData from "@/data/products.json";
import { getCategoryBySlug } from "@/data/categories";
import {
  siteConfig,
  productImageUrl,
  displayName,
  whatsappLink,
} from "@/data/siteConfig";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProtectedImage from "@/components/ProtectedImage";
import PriceBand from "@/components/PriceBand";
import ProductCard, { Product } from "@/components/ProductCard";
import { IconWhatsApp, IconPhone, IconMapPin } from "@/components/Icons";

const allProducts = productsData as Product[];

interface ProductPageProps {
  params: Promise<{
    category: string;
    productSlug: string;
  }>;
}

export async function generateStaticParams() {
  return allProducts.map((p) => ({
    category: p.categorySlug,
    productSlug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { category: categorySlug, productSlug } = await params;
  const product = allProducts.find(
    (p) => p.categorySlug === categorySlug && p.slug === productSlug
  );

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  const title = displayName(product);
  const pageTitle = `${title} (Model ${product.productNo}) — ${product.category}`;
  const url = `${siteConfig.url}/${product.categorySlug}/${product.slug}/`;
  const imgUrl = productImageUrl(product, { width: 1000, quality: 85 });
  const desc = `Model ${product.productNo} ${product.category} from Trophy House Indore. Custom engraving, sample viewing in 3 Indore showrooms, and bulk supply.`;

  return {
    title: pageTitle,
    description: desc,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: pageTitle,
      description: desc,
      url,
      images: [
        {
          url: imgUrl,
          width: 1000,
          height: 1000,
          alt: title,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: ProductPageProps) {
  const { category: categorySlug, productSlug } = await params;
  const product = allProducts.find(
    (p) => p.categorySlug === categorySlug && p.slug === productSlug
  );

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.categorySlug);
  const title = displayName(product);
  const imgUrl = productImageUrl(product, { width: 1000, quality: 85 });
  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");

  // 4 related recommendations from same category
  const relatedProducts = allProducts
    .filter(
      (p) =>
        p.categorySlug === product.categorySlug &&
        p.productNo !== product.productNo
    )
    .slice(0, 4);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    image: [imgUrl],
    description: `Model ${product.productNo} ${product.category} by Trophy House Indore. Engraved and supplied in quantity.`,
    sku: `TH-${product.productNo}`,
    mpn: String(product.productNo),
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/${product.categorySlug}/${product.slug}/`,
      priceCurrency: "INR",
      price: product.priceBand ? String(product.priceBand * 250) : "100",
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: siteConfig.name,
      },
    },
  };

  const whatsappMessage = `Hi Trophy House, I'm interested in "${title}" (Model ${product.productNo}, ${product.category}). Could you share availability and pricing?`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <div className="mx-auto max-w-shell px-4 py-6 md:px-6 md:py-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            {
              label: category?.title ?? product.category,
              href: `/${product.categorySlug}/`,
            },
            { label: title },
          ]}
        />

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Image Spotlight */}
          <div className="lg:col-span-6">
            <div className="plinth relative mx-auto aspect-square w-full max-w-[26rem] overflow-hidden rounded-xl border border-line shadow-sm lg:sticky lg:top-40 lg:max-w-none">
              <ProtectedImage
                src={imgUrl}
                alt={title}
                priority
                sizes="(max-width: 1024px) 100vw, 550px"
                className="object-contain p-8 md:p-14"
              />
              {/* Plinth shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[28%] bottom-[10%] h-3 rounded-[50%] bg-ink/10 blur-md"
              />
            </div>
          </div>

          {/* Right Column: Product Info & Enquiry Funnel */}
          <div className="lg:col-span-6">
            <p className="eyebrow text-gold-strong">
              {category?.title ?? product.category}
            </p>
            <h1 className="mt-3 font-display text-xl font-semibold leading-tight text-text">
              {title}
            </h1>
            <p className="nums mt-2.5 text-sm text-subtle">
              Model {product.productNo}
            </p>

            {/* Indicative Price Band */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-line py-5">
              <PriceBand band={product.priceBand} size="lg" />
              <span className="text-xs text-subtle">
                Indicative range · exact rate quoted on enquiry
              </span>
            </div>

            {/* Available Sizes if any */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-6">
                <h2 className="eyebrow text-subtle">Available Sizes</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((s, idx) => (
                    <li
                      key={idx}
                      className="nums rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-text shadow-sm"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTAs */}
            <div className="mt-7 space-y-3">
              <a
                href={whatsappLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex h-14 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-whatsapp px-7 text-base font-semibold text-white shadow-md transition duration-300 hover:brightness-95 active:scale-[0.98]"
              >
                <IconWhatsApp className="h-[22px] w-[22px]" />
                Enquire on WhatsApp
              </a>

              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-line bg-surface text-sm font-semibold text-text shadow-sm transition hover:border-line-gold hover:bg-surface-2"
              >
                <IconPhone className="h-[18px] w-[18px] text-gold-strong" />
                Call {siteConfig.phones[0]}
              </a>
            </div>

            {/* Product Value Props */}
            <div className="mt-8 space-y-3.5 border-t border-line-soft pt-6 text-sm text-muted">
              <div className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span>
                  <strong>Custom Engraving:</strong> Names, logos, titles and dates
                  engraved or printed with high precision.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span>
                  <strong>Bulk &amp; Quantity Rates:</strong> Discounted tiered
                  pricing for schools, clubs, sports meets and corporates.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span>
                  <strong>Inspect Samples:</strong> Available to view and handle
                  at all three Trophy House showrooms in Indore.
                </span>
              </div>
            </div>

            {/* Showrooms Direct Link */}
            <div className="mt-6 rounded-lg border border-line bg-surface-2 p-4">
              <p className="flex items-center gap-2 text-xs font-semibold text-text">
                <IconMapPin className="h-4 w-4 text-gold-strong" />
                Available at 3 Indore Showrooms
              </p>
              <p className="mt-1 text-xs text-subtle">
                Usha Nagar Extn. · Jawahar Marg · Sanwer Road Factory
              </p>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-line pt-12 md:mt-24 md:pt-16">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-xl font-semibold text-text">
                More in {category?.title ?? product.category}
              </h2>
              <Link
                href={`/${product.categorySlug}/`}
                className="text-sm font-semibold text-gold-strong transition hover:text-text"
              >
                View all →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.productNo} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
