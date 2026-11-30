import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { GUIDE_SLUGS, GUIDES } from "@/data/seoContent";
import { buildCollectionPageJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  Button,
  Container,
  Heading,
  Section,
  SectionHeader,
} from "@/components/ui";
import {
  IconArrowRight,
  IconWhatsApp,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Trophy, Medal & Corporate Award Buying Guides — Trophy House Indore",
  description:
    "Practical buying guides on acrylic vs wood vs metal trophies, customized sports medals, corporate mementos and certificate printing in Indore.",
  alternates: {
    canonical: `${siteConfig.url}/guides/`,
  },
  openGraph: {
    type: "website",
    title: "Trophy, Medal & Award Buying Guides — Trophy House Indore",
    description:
      "Compare trophy materials, engraving methods, sports medals and bulk institutional ordering workflows.",
    url: `${siteConfig.url}/guides/`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Award & Trophy Buying Guides — Trophy House Indore",
    description:
      "Clear buyer guides for schools, tournaments and corporate recognition teams in Indore & Madhya Pradesh.",
  },
};

export default function GuidesIndexPage() {
  const articles = GUIDE_SLUGS.map((slug) => GUIDES[slug]);

  const collectionJsonLd = buildCollectionPageJsonLd({
    name: "Trophy & Award Buying Guides — Trophy House Indore",
    description: metadata.description ?? "",
    url: `${siteConfig.url}/guides/`,
    items: articles.map((article) => ({
      name: article.title,
      url: `${siteConfig.url}/guides/${article.slug}/`,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      {/* 1. HEADER BAND */}
      <section className="ink-band relative overflow-hidden text-on-ink">
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 top-0 h-px"
        />
        <Container className="py-12 md:py-16">
          <Breadcrumbs
            onInk
            items={[
              { label: "Home", href: "/" },
              { label: "Buyer Guides" },
            ]}
          />
          <div className="mt-6 max-w-3xl">
            <p className="eyebrow flex items-center gap-3 text-gold-bright">
              <span aria-hidden="true" className="h-px w-8 bg-gold-bright/70" />
              Buyer Knowledge Base
            </p>
            <Heading as="h1" variant="display" className="mt-4 text-on-ink">
              Trophy, medal &amp; award buying guides
            </Heading>
            <p className="mt-4 text-base leading-relaxed text-on-ink-muted sm:text-lg">
              Clear, workshop-grounded guides to choosing trophy materials, engraving
              methods, sports medals and framed certificates for Indore schools,
              tournaments and corporate ceremonies.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. GUIDES GRID */}
      <Section tone="default">
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/guides/${article.slug}/`}
              className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-6 shadow-sm transition hover:border-line-gold hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-gold-strong">
                  <span>{article.categoryLabel}</span>
                  <span className="text-subtle">{article.readTime}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-normal text-text transition group-hover:text-gold-strong">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {article.directAnswer}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-gold-strong">
                Read full guide
                <IconArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* 3. LOCAL & PRODUCT LANDING LINKS */}
      <Section tone="alt" spacing="compact">
        <SectionHeader
          eyebrow="Explore by occasion"
          title="Dedicated Indore & product pages"
        />
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Trophy Manufacturer & Shop in Indore", href: "/trophy-manufacturer-indore/" },
            { label: "Corporate Awards & Mementos in Indore", href: "/corporate-awards-indore/" },
            { label: "Sports Trophies & Medals in Indore", href: "/sports-trophies-medals-indore/" },
            { label: "Certificates & Framed Plaques", href: "/certificates/" },
            { label: "Mementos, Plaques & Award Shields", href: "/mementos-plaques-shields/" },
            { label: "Bulk & Institutional Quote Builder", href: "/bulk-corporate-orders/" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between rounded-lg border border-line bg-surface px-4 py-3 text-sm font-medium text-text transition hover:border-line-gold hover:bg-gold-tint/40"
            >
              <span>{item.label}</span>
              <IconArrowRight className="h-4 w-4 shrink-0 text-gold-strong" />
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line-gold/50 bg-surface p-6">
          <div>
            <p className="font-display text-xl text-text">
              Need help matching a model to your budget or date?
            </p>
            <p className="mt-1 text-sm text-muted">
              Message your event date and approximate piece count on WhatsApp for quick catalogue guidance.
            </p>
          </div>
          <Button
            href={whatsappLink("Hello Trophy House, I read your buying guides and would like help selecting trophies/awards.")}
            external
            variant="whatsapp"
          >
            <IconWhatsApp className="h-4 w-4" />
            Chat on WhatsApp
          </Button>
        </div>
      </Section>
    </>
  );
}
