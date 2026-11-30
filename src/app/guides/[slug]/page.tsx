import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { GUIDE_SLUGS, GUIDES } from "@/data/seoContent";
import { buildArticleJsonLd, buildFaqJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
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
  IconPhone,
  IconWhatsApp,
} from "@/components/Icons";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES[slug];
  if (!guide) {
    return { title: "Guide Not Found" };
  }

  const canonicalUrl = `${siteConfig.url}/guides/${guide.slug}/`;
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: canonicalUrl,
      images: [
        {
          url: `${siteConfig.url}/images/hero-awards.png`,
          width: 1600,
          height: 900,
          alt: `${guide.title} — Trophy House Indore`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.metaDescription,
    },
  };
}

export default async function GuideArticlePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = GUIDES[slug];
  if (!guide) {
    notFound();
  }

  const canonicalUrl = `${siteConfig.url}/guides/${guide.slug}/`;
  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");

  const articleJsonLd = buildArticleJsonLd({
    title: guide.title,
    description: guide.metaDescription,
    url: canonicalUrl,
  });

  const faqJsonLd = buildFaqJsonLd(guide.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {guide.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* 1. ARTICLE HERO */}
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
              { label: "Guides", href: "/guides/" },
              { label: guide.categoryLabel },
            ]}
          />
          <div className="mt-6 max-w-3xl">
            <p className="eyebrow flex items-center gap-3 text-gold-bright">
              <span aria-hidden="true" className="h-px w-8 bg-gold-bright/70" />
              {guide.categoryLabel} · {guide.readTime}
            </p>
            <Heading as="h1" variant="display" className="mt-4 text-on-ink">
              {guide.title}
            </Heading>

            <div className="mt-6 rounded-xl border border-gold-bright/30 bg-ink-light/45 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright">
                Quick Answer Summary
              </p>
              <p className="mt-2 text-base leading-relaxed text-on-ink-muted">
                {guide.directAnswer}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. ARTICLE BODY */}
      <Section tone="default">
        <article className="mx-auto max-w-3xl space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <Heading as="h2" variant="h3" className="text-text">
                {section.heading}
              </Heading>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-text sm:text-base"
                    >
                      <IconCheck className="mt-1 h-4 w-4 shrink-0 text-gold-strong" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {guide.comparisonTable && (
            <section>
              <Heading as="h2" variant="h3" className="text-text">
                {guide.comparisonTable.caption}
              </Heading>
              <div className="mt-4 overflow-x-auto rounded-lg border border-line bg-surface shadow-sm">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead className="border-b border-line bg-surface-2 text-xs font-semibold uppercase tracking-[0.08em] text-subtle">
                    <tr>
                      {guide.comparisonTable.headers.map((header) => (
                        <th key={header} className="px-4 py-3">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {guide.comparisonTable.rows.map((row, idx) => (
                      <tr key={idx} className="align-top">
                        {row.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className={`px-4 py-3 ${
                              cellIdx === 0
                                ? "font-semibold text-text"
                                : "text-muted"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </article>
      </Section>

      {/* 3. FAQS */}
      {guide.faqs.length > 0 && (
        <Section tone="alt">
          <div className="mx-auto max-w-3xl">
            <SectionHeader
              eyebrow="Common questions"
              title="Key buyer questions answered"
            />
            <Accordion
              className="mt-6"
              defaultOpenId="guide-faq-0"
              items={guide.faqs.map((faq, idx) => ({
                id: `guide-faq-${idx}`,
                title: faq.question,
                content: faq.answer,
              }))}
            />
          </div>
        </Section>
      )}

      {/* 4. RELATED LINKS & CTA */}
      <Section tone="ink" spacing="compact">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-gold-bright">Next steps</p>
            <h2 className="mt-2 font-display text-2xl font-normal text-on-ink sm:text-3xl">
              Explore matching award categories
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {guide.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-on-ink transition hover:border-gold-bright/50 hover:bg-white/10"
                >
                  {link.label}
                  <IconArrowRight className="h-3 w-3 text-gold-bright" />
                </Link>
              ))}
              <Link
                href="/guides/"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-on-ink transition hover:border-gold-bright/50 hover:bg-white/10"
              >
                All Guides
                <IconArrowRight className="h-3 w-3 text-gold-bright" />
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Button
              href={whatsappLink(`Hello Trophy House, I have an enquiry after reading: ${guide.title}`)}
              external
              variant="whatsapp"
            >
              <IconWhatsApp className="h-4 w-4" />
              WhatsApp Enquiry
            </Button>
            <Button href={`tel:${cleanPhone}`} variant="on-ink-outline">
              <IconPhone className="h-4 w-4" />
              Call Now
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
