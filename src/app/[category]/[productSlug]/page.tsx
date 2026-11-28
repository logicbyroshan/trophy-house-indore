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
  bandLabel,
} from "@/data/siteConfig";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductGallery from "@/components/ProductGallery";
import ProductActions from "@/components/ProductActions";
import PriceBand from "@/components/PriceBand";
import ProductCard, { Product } from "@/components/ProductCard";
import {
  Accordion,
  Button,
  Card,
  Container,
  Heading,
} from "@/components/ui";
import {
  IconEngrave,
  IconTruck,
  IconMapPin,
  IconArrowRight,
  IconInfo,
} from "@/components/Icons";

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
  const categoryTitle = category?.title ?? product.category;
  const title = displayName(product);
  const imgUrl = productImageUrl(product, { width: 1000, quality: 85 });

  // Smartly pick 4 adjacent sibling products from the same category for varied internal linking
  const siblings = allProducts.filter(
    (p) => p.categorySlug === product.categorySlug
  );
  const currentIdx = siblings.findIndex((p) => p.slug === product.slug);
  const relatedProducts: Product[] = [];
  for (let offset = 1; offset <= siblings.length && relatedProducts.length < 4; offset++) {
    const candidate = siblings[(currentIdx + offset) % siblings.length];
    if (candidate && candidate.slug !== product.slug) {
      relatedProducts.push(candidate);
    }
  }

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
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: siteConfig.name,
      },
    },
  };

  const specRows = [
    { label: "Model Number", value: `#${product.productNo}`, nums: true },
    { label: "Category", value: categoryTitle, nums: false },
    { label: "Price Indicator", value: bandLabel(product.priceBand), nums: false },
    ...(product.sizes && product.sizes.length > 0
      ? [{ label: "Sizes", value: product.sizes.join(" · "), nums: true }]
      : []),
    {
      label: "Customisation",
      value: "Engraving, colour printing & plates (quoted on enquiry)",
      nums: false,
    },
    {
      label: "Showroom Viewing",
      value: "Usha Nagar Extn., Jawahar Marg & Sanwer Road, Indore",
      nums: false,
    },
  ];

  const detailAccordionItems = [
    {
      id: "engraving",
      title: "Custom engraving & logo branding",
      content:
        "Every award can be personalised at our Sanwer Road facility with recipient names, event titles, dates, and organisation logos. Share your details on WhatsApp to discuss finishing options and artwork layout.",
    },
    {
      id: "pricing",
      title: "How enquiry-based & bulk pricing works",
      content:
        "Exact rates depend on the selected size, engraving/printing requirements, and total quantity. Pricing is shared directly on enquiry — engraving, printing, and GST are quoted transparently.",
    },
    {
      id: "showrooms",
      title: "Inspect in person across 3 Indore showrooms",
      content:
        "Handle physical pieces and compare finishes at our Main Showroom (166, Usha Nagar Extn.), Jawahar Marg (74, Nandlal Pura Square), or our Sanwer Road Industrial Area factory showroom.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <Container className="py-6 md:py-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            {
              label: categoryTitle,
              href: `/${product.categorySlug}/`,
            },
            { label: title },
          ]}
        />

        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Interactive Museum Spotlight Gallery */}
          <div className="lg:col-span-6">
            <ProductGallery
              product={product}
              title={title}
              imageUrl={imgUrl}
            />
          </div>

          {/* Right Column: Editorial Product Information & Conversion Funnel */}
          <div className="lg:col-span-6">
            <Link
              href={`/${product.categorySlug}/`}
              className="eyebrow inline-flex items-center gap-2 text-gold-strong transition hover:text-text"
            >
              <span
                aria-hidden="true"
                className="h-px w-6 bg-gradient-to-r from-gold to-gold-strong/40"
              />
              {categoryTitle}
            </Link>

            <Heading as="h1" variant="h1" className="mt-3 text-text">
              {title}
            </Heading>

            <p className="nums mt-2 text-sm font-medium text-subtle">
              Model {product.productNo}
            </p>

            {/* Indicative Price Band */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-line py-5">
              <PriceBand band={product.priceBand} size="lg" showTooltip />
              <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                <IconInfo className="h-3.5 w-3.5 shrink-0 text-gold-strong" />
                {product.priceBand !== null
                  ? "Indicative range · exact rate quoted on enquiry"
                  : "Exact rate quoted on enquiry · quantity pricing available"}
              </span>
            </div>

            {/* Interactive Size, Quantity & Conversion CTAs */}
            <div className="mt-6">
              <ProductActions
                title={title}
                productNo={product.productNo}
                categoryTitle={categoryTitle}
                sizes={product.sizes}
              />
            </div>

            {/* Craft Assurance Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Card variant="subtle" padding="sm">
                <IconEngrave className="h-[18px] w-[18px] text-gold-strong" />
                <p className="mt-2 text-xs font-semibold text-text">
                  Custom Engraving
                </p>
                <p className="mt-0.5 text-[0.72rem] leading-snug text-subtle">
                  Names, logos &amp; event dates
                </p>
              </Card>
              <Card variant="subtle" padding="sm">
                <IconTruck className="h-[18px] w-[18px] text-gold-strong" />
                <p className="mt-2 text-xs font-semibold text-text">
                  Bulk Supply
                </p>
                <p className="mt-0.5 text-[0.72rem] leading-snug text-subtle">
                  Quantity pricing available
                </p>
              </Card>
              <Card variant="subtle" padding="sm">
                <IconMapPin className="h-[18px] w-[18px] text-gold-strong" />
                <p className="mt-2 text-xs font-semibold text-text">
                  3 Showrooms
                </p>
                <p className="mt-0.5 text-[0.72rem] leading-snug text-subtle">
                  Inspect in person in Indore
                </p>
              </Card>
            </div>

            {/* Structured Product Specifications Sheet */}
            <Card variant="default" padding="none" className="mt-7 overflow-hidden">
              <div className="border-b border-line-soft bg-surface-2/60 px-5 py-3">
                <h2 className="eyebrow text-gold-strong">Specifications</h2>
              </div>
              <dl className="divide-y divide-line-soft">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 px-5 py-3 text-sm sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-subtle sm:col-span-4">
                      {row.label}
                    </dt>
                    <dd
                      className={`text-xs font-medium text-text sm:col-span-8 sm:text-sm ${
                        row.nums ? "nums" : ""
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>

            {/* Expandable Details Accordion */}
            <div className="mt-6">
              <Accordion
                items={detailAccordionItems}
                defaultOpenId="engraving"
              />
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section
            aria-label={`More in ${categoryTitle}`}
            className="mt-16 border-t border-line pt-12 md:mt-24 md:pt-16"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-gold-strong">Continue browsing</p>
                <Heading as="h2" variant="h2" className="mt-2 text-text">
                  More in {categoryTitle}
                </Heading>
              </div>
              <Button
                href={`/${product.categorySlug}/`}
                variant="secondary"
                size="sm"
                iconRight={<IconArrowRight className="h-3.5 w-3.5" />}
              >
                View all {category?.count ?? ""} designs
              </Button>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={`${p.categorySlug}/${p.slug}`} product={p} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}
