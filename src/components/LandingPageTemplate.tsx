import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  displayName,
  productImageUrl,
  siteConfig,
  whatsappLink,
} from "@/data/siteConfig";
import {
  getProductsByNos,
  type LandingPageData,
} from "@/data/seoContent";
import { buildCollectionPageJsonLd, buildFaqJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import {
  Accordion,
  Button,
  Container,
  Heading,
  Section,
  SectionHeader,
} from "@/components/ui";
import {
  IconArrowRight,
  IconCheck,
  IconMapPin,
  IconPhone,
  IconWhatsApp,
} from "@/components/Icons";

export function buildLandingMetadata(data: LandingPageData): Metadata {
  const canonicalUrl = `${siteConfig.url}/${data.slug}/`;
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      title: data.metaTitle,
      description: data.metaDescription,
      url: canonicalUrl,
      images: [
        {
          url: `${siteConfig.url}/images/hero-awards.png`,
          width: 1600,
          height: 900,
          alt: `${data.title} — Trophy House Indore`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDescription,
    },
  };
}

interface LandingPageTemplateProps {
  data: LandingPageData;
}

export default function LandingPageTemplate({ data }: LandingPageTemplateProps) {
  const products = getProductsByNos(data.featuredProductNos);
  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");
  const canonicalUrl = `${siteConfig.url}/${data.slug}/`;

  const faqJsonLd = buildFaqJsonLd(data.faqs);
  const collectionJsonLd = buildCollectionPageJsonLd({
    name: data.h1,
    description: data.metaDescription,
    url: canonicalUrl,
    items: products.map((product) => ({
      name: `${displayName(product)} (Model ${product.productNo})`,
      url: `${siteConfig.url}/${product.categorySlug}/${product.slug}/`,
      image: productImageUrl(product, { width: 800, quality: 80 }),
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO BAND */}
      <section className="ink-band relative overflow-hidden text-on-ink">
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 top-0 h-px"
        />
        <Container className="py-12 md:py-16 lg:py-20">
          <Breadcrumbs
            onInk
            items={[
              { label: "Home", href: "/" },
              { label: data.title },
            ]}
          />

          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.85fr)] lg:items-center">
            <div>
              <p className="eyebrow flex items-center gap-3 text-gold-bright">
                <span aria-hidden="true" className="h-px w-8 bg-gold-bright/70" />
                {data.eyebrow}
              </p>
              <Heading
                as="h1"
                variant="display"
                className="mt-4 text-on-ink"
              >
                {data.h1}
              </Heading>
              <p className="mt-5 max-w-[64ch] text-base leading-relaxed text-on-ink-muted sm:text-lg">
                {data.directAnswer}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  href={whatsappLink(data.whatsappPrefill)}
                  external
                  variant="whatsapp"
                  size="lg"
                >
                  <IconWhatsApp className="h-5 w-5" />
                  Request Quote on WhatsApp
                </Button>
                <Button
                  href={`tel:${cleanPhone}`}
                  variant="on-ink-outline"
                  size="lg"
                >
                  <IconPhone className="h-4 w-4" />
                  Call {siteConfig.phones[0]}
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-gold-bright/25 bg-ink-light/40 p-6 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright">
                At a glance · Trophy House Indore
              </p>
              <ul className="mt-4 space-y-3">
                {data.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-on-ink-muted"
                  >
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  href="/bulk-corporate-orders/"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-gold-bright transition hover:text-white"
                >
                  Open Bulk Enquiry Builder
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. EDITORIAL DETAILS, SERVICE AREAS & COMPARISON MATRIX */}
      <Section tone="default">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)] lg:items-start">
          <div className="space-y-9">
            {data.sections.map((section) => (
              <div key={section.heading}>
                <Heading as="h2" variant="h3" className="text-text">
                  {section.heading}
                </Heading>
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-[66ch] text-base leading-relaxed text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {data.serviceAreasNote && (
              <div className="rounded-lg border border-line-gold/50 bg-gold-tint/40 p-5">
                <div className="flex items-start gap-3">
                  <IconMapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-strong" />
                  <div>
                    <h3 className="text-sm font-semibold text-text">
                      Indore Showrooms & Serviceable Madhya Pradesh Coverage
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {data.serviceAreasNote}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            {data.comparisonRows && data.comparisonRows.length > 0 && (
              <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-sm">
                <div className="border-b border-line bg-surface-2 px-5 py-3.5">
                  <h2 className="font-display text-lg font-medium text-text">
                    {data.comparisonTitle ?? "Quick Specification Overview"}
                  </h2>
                </div>
                <div className="divide-y divide-line">
                  {data.comparisonRows.map((row) => (
                    <div key={row.feature} className="px-5 py-4">
                      <p className="text-sm font-semibold text-text">
                        {row.feature}
                      </p>
                      <p className="mt-1 text-sm text-muted">{row.detail}</p>
                      <p className="mt-1.5 text-xs font-medium text-gold-strong">
                        Best for: {row.bestFor}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-lg border border-line bg-surface p-5 shadow-sm">
              <h3 className="font-display text-base font-medium text-text">
                Direct Category Catalogues
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.relatedCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/${cat.slug}/`}
                    className="inline-flex items-center gap-1 rounded-[6px] border border-line bg-bg px-3 py-1.5 text-xs font-medium text-text transition hover:border-line-gold hover:bg-gold-tint/40"
                  >
                    {cat.title}
                    <IconArrowRight className="h-3 w-3 text-gold-strong" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* 3. FEATURED MODELS GRID */}
      {products.length > 0 && (
        <Section tone="alt">
          <SectionHeader
            eyebrow="Selected designs"
            title="Popular models ready for custom branding"
            action={
              data.relatedCategories[0] && (
                <Link
                  href={`/${data.relatedCategories[0].slug}/`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-gold-strong transition hover:text-text"
                >
                  Browse {data.relatedCategories[0].title}
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              )
            }
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.productNo} product={product} />
            ))}
          </div>
        </Section>
      )}

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      {data.faqs.length > 0 && (
        <Section tone="default">
          <div className="mx-auto max-w-3xl">
            <SectionHeader
              eyebrow="Buyer answers"
              title="Frequently asked questions"
              align="center"
            />
            <Accordion
              className="mt-8"
              defaultOpenId="faq-0"
              items={data.faqs.map((faq, idx) => ({
                id: `faq-${idx}`,
                title: faq.question,
                content: faq.answer,
              }))}
            />
          </div>
        </Section>
      )}

      {/* 5. RELATED PAGES & INDORE SHOWROOM CTA */}
      <Section tone="ink" spacing="compact">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-gold-bright">Explore further</p>
            <h2 className="mt-2 font-display text-2xl font-normal text-on-ink sm:text-3xl">
              Compare categories, buyer guides & bulk pricing
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {data.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-on-ink transition hover:border-gold-bright/50 hover:bg-white/10"
                >
                  {link.label}
                  <IconArrowRight className="h-3 w-3 text-gold-bright" />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Button
              href={whatsappLink(data.whatsappPrefill)}
              external
              variant="whatsapp"
            >
              <IconWhatsApp className="h-4 w-4" />
              WhatsApp Enquiry
            </Button>
            <Button href="/#showrooms" variant="on-ink-outline">
              View 3 Indore Showrooms
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
