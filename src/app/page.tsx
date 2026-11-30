import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import productsData from "@/data/products.json";
import { CATEGORIES } from "@/data/categories";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import ProductCard, { Product } from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import ProtectedImage from "@/components/ProtectedImage";
import {
  Button,
  Card,
  Container,
  Heading,
  Section,
  SectionHeader,
} from "@/components/ui";
import {
  IconArrowRight,
  IconWhatsApp,
  IconMapPin,
  IconFactory,
  IconEngrave,
  IconTruck,
  IconPhone,
  IconMail,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Trophy House Indore — Quality Awards, Trophies & Medals",
  description:
    "Manufacturer and supplier of wood, acrylic, ABS and metal trophies, medals, badges and mementoes. Three showrooms in Indore and Sanwer Road factory.",
  alternates: {
    canonical: `${siteConfig.url}/`,
  },
};

const allProducts = productsData as Product[];

const bestsellerIds = [3003, 3005, 3006, 3017, 3019, 3028, 3041, 3042];
const bestSellers = bestsellerIds
  .map((id) => allProducts.find((p) => p.productNo === id))
  .filter((p): p is Product => Boolean(p));

const featuredIds = [3023, 3024, 3037, 3038, 3043, 3069, 3070, 3074];
const featuredPieces = featuredIds
  .map((id) => allProducts.find((p) => p.productNo === id))
  .filter((p): p is Product => Boolean(p));

const DIFFERENTIATORS = [
  {
    icon: IconFactory,
    title: "Own manufacturing",
    subtitle: "Factory on Sanwer Road",
  },
  {
    icon: IconEngrave,
    title: "Custom engraving",
    subtitle: "Names, logos & dates",
  },
  {
    icon: IconTruck,
    title: "Bulk supply",
    subtitle: "Schools & corporates",
  },
  {
    icon: IconMapPin,
    title: "3 showrooms",
    subtitle: "Across Indore",
  },
];

export default function HomePage() {
  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");

  return (
    <>
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="ink-band relative flex min-h-[calc(100svh-7.5rem)] items-center overflow-hidden text-on-ink lg:min-h-[calc(100svh-9.5rem)]">
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 top-0 h-px"
        />

        <Container className="py-8 md:py-12 lg:py-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy Column */}
            <div className="animate-rise lg:col-span-6">
              <p className="eyebrow flex items-center gap-3 text-gold-bright">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-gradient-to-r from-gold-bright to-gold/30"
                />
                Made in Indore
              </p>

              <Heading
                as="h1"
                variant="display"
                className="mt-5 max-w-[13ch] text-on-ink"
              >
                Awards worthy of the{" "}
                <em className="not-italic text-gradient-gold">achievement</em>
              </Heading>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  href="#categories"
                  variant="gold"
                  size="lg"
                  iconRight={
                    <IconArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
                  }
                >
                  Browse the catalogue
                </Button>
                <Button
                  href={whatsappLink(
                    "Hi Trophy House, I'd like to know more about your trophies and pricing."
                  )}
                  variant="on-ink-outline"
                  size="lg"
                  iconLeft={
                    <IconWhatsApp className="h-[19px] w-[19px] text-whatsapp-bright" />
                  }
                >
                  Enquire on WhatsApp
                </Button>
              </div>

              {/* Verified Architectural Facts Strip */}
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-on-ink-subtle/20 pt-6 sm:gap-5">
                <div className="min-w-0">
                  <dt className="text-[0.625rem] font-medium uppercase tracking-[0.1em] text-on-ink-subtle sm:text-[0.6875rem] sm:tracking-[0.14em]">
                    Designs
                  </dt>
                  <dd className="nums mt-1 font-display text-display-lg text-gold-champagne">
                    526
                  </dd>
                </div>
                <div className="min-w-0 border-l border-on-ink-subtle/20 pl-3 sm:pl-4">
                  <dt className="text-[0.625rem] font-medium uppercase tracking-[0.1em] text-on-ink-subtle sm:text-[0.6875rem] sm:tracking-[0.14em]">
                    Families
                  </dt>
                  <dd className="nums mt-1 font-display text-display-lg text-on-ink">
                    6
                  </dd>
                </div>
                <div className="min-w-0 border-l border-on-ink-subtle/20 pl-3 sm:pl-4">
                  <dt className="text-[0.625rem] font-medium uppercase tracking-[0.1em] text-on-ink-subtle sm:text-[0.6875rem] sm:tracking-[0.14em]">
                    Showrooms
                  </dt>
                  <dd className="nums mt-1 font-display text-display-lg text-on-ink">
                    3 Indore
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Hero Trophy Showcase */}
            <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
              <div className="relative aspect-[1183/1245] w-full max-w-[19rem] sm:max-w-[27.5rem] lg:h-[min(70svh,41rem)] lg:w-auto lg:max-w-full">
                <ProtectedImage
                  src="/images/hero-awards.webp"
                  alt="Trophy House Indore — gold cup, star trophy, crystal award, certificate frame, medal and lapel badge"
                  fill
                  priority
                  quality={70}
                  sizes="(max-width: 640px) 304px, (max-width: 1024px) 440px, 600px"
                  className="object-contain object-center"
                />
              </div>
            </div>
          </div>
        </Container>

        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-60"
        />
      </section>

      {/* 2. ARCHITECTURAL DIFFERENTIATORS BAR */}
      <section
        aria-label="Manufacturing and service highlights"
        className="border-b border-line bg-bg-alt"
      >
        <Container className="py-7 md:py-9">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-line">
            {DIFFERENTIATORS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-3 sm:gap-3.5 ${
                    idx > 0 ? "md:pl-6 lg:pl-8" : ""
                  } ${idx < DIFFERENTIATORS.length - 1 ? "md:pr-4" : ""}`}
                >
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-line-gold bg-gold-tint text-gold-strong shadow-xs">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug text-text">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-subtle">
                      {item.subtitle}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. SHOP BY CATEGORY — THE SIX FAMILIES */}
      <Section id="categories" tone="default">
        <SectionHeader
          eyebrow="The catalogue"
          title="Shop by category"
        />

        <div className="mt-9 grid grid-cols-2 gap-3.5 sm:gap-4 md:mt-11 lg:grid-cols-3 lg:gap-5">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.slug} category={cat} />
          ))}
        </div>
      </Section>

      {/* 4. BEST SELLERS */}
      <Section tone="alt">
        <SectionHeader
          eyebrow="Most requested"
          title="Best sellers"
          action={
            <Button
              href="/wood-trophies/"
              variant="tertiary"
              size="sm"
              iconRight={<IconArrowRight className="h-3.5 w-3.5" />}
            >
              See all wood trophies
            </Button>
          }
        />

        <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 md:mt-11 lg:grid-cols-4 lg:gap-5">
          {bestSellers.map((product) => (
            <ProductCard
              key={`${product.categorySlug}/${product.slug}`}
              product={product}
            />
          ))}
        </div>
      </Section>

      {/* 5. BULK & CORPORATE EDITORIAL ATELIER BANNER */}
      <Section tone="ink" spacing="default">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-gold-bright">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-gradient-to-r from-gold-bright to-gold/30"
              />
              Bulk &amp; corporate
            </p>
            <Heading
              as="h2"
              variant="h2"
              className="mt-3 max-w-[20ch] text-on-ink"
            >
              Annual day, sports meet or employee awards?
            </Heading>
            <p className="mt-4 max-w-xl text-body-lg text-on-ink-muted">
              Mixed categories, custom engraving, your logo, your dates — and
              quantity pricing. Tell us the occasion and the numbers, and
              we&apos;ll quote you directly.
            </p>
          </div>

          {/* Elevated Conversion Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-gold/25 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-bright">
                Direct factory quotation
              </p>
              <p className="mt-1.5 text-sm text-on-ink-muted">
                Build a quick brief online or message our Indore desk on
                WhatsApp for immediate assistance.
              </p>
              <div className="mt-5 space-y-2.5">
                <Button
                  href="/bulk-corporate-orders/"
                  variant="gold"
                  size="lg"
                  fullWidth
                  iconRight={
                    <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  }
                >
                  Request a bulk quote
                </Button>
                <Button
                  href={whatsappLink(
                    "Hi, I'd like a quote for a bulk/corporate trophy order. Occasion: ___ Quantity: ___"
                  )}
                  variant="on-ink-outline"
                  size="md"
                  fullWidth
                  iconLeft={
                    <IconWhatsApp className="h-[18px] w-[18px] text-whatsapp-bright" />
                  }
                >
                  Message us now
                </Button>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-on-ink-subtle/20 pt-3.5 text-xs text-on-ink-subtle">
                <span>Prefer a quick call?</span>
                <a
                  href={`tel:${cleanPhone}`}
                  className="nums inline-flex items-center gap-1.5 font-semibold text-gold-bright transition hover:text-gold-champagne"
                >
                  <IconPhone className="h-3.5 w-3.5" />
                  {siteConfig.phones[0]}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 6. FEATURED PIECES */}
      <Section tone="default">
        <SectionHeader
          eyebrow="Handpicked"
          title="Featured pieces"
          action={
            <Button
              href="/search/"
              variant="secondary"
              size="sm"
              iconRight={<IconArrowRight className="h-3.5 w-3.5" />}
            >
              Explore full catalogue
            </Button>
          }
        />

        <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 md:mt-11 lg:grid-cols-4 lg:gap-5">
          {featuredPieces.map((product) => (
            <ProductCard
              key={`${product.categorySlug}/${product.slug}`}
              product={product}
            />
          ))}
        </div>
      </Section>

      {/* 7. THREE SHOWROOMS & FACTORY IN INDORE */}
      <Section id="showrooms" tone="alt">
        <SectionHeader
          eyebrow="Come and see"
          title="Three showrooms in Indore"
        />

        <div className="mt-9 grid gap-4 md:mt-11 md:grid-cols-3 md:gap-5">
          {siteConfig.showrooms.map((showroom, idx) => (
            <Card
              key={showroom.name}
              variant="interactive"
              padding="md"
              className="flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="nums text-xs font-semibold tracking-[0.14em] text-gold-strong">
                    0{idx + 1}
                  </span>
                  {showroom.tag && (
                    <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-subtle">
                      {showroom.tag}
                    </span>
                  )}
                </div>
                <Heading as="h3" variant="h3" className="mt-3 text-text">
                  {showroom.name}
                </Heading>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {showroom.address}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-line-soft pt-3.5">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    showroom.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[28px] items-center gap-1.5 py-1 text-xs font-semibold text-gold-strong transition hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <IconMapPin className="h-3.5 w-3.5" />
                  Get directions →
                </a>
                <a
                  href={`tel:${cleanPhone}`}
                  className="inline-flex min-h-[28px] items-center gap-1 py-1 text-xs font-medium text-subtle transition hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <IconPhone className="h-3.5 w-3.5 text-gold-strong" />
                  Call
                </a>
              </div>
            </Card>
          ))}
        </div>

        {/* Factory & Direct Desk Strip */}
        <Card
          variant="subtle"
          padding="sm"
          className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <div className="flex items-start gap-3 sm:items-center">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-line-gold bg-gold-tint text-gold-strong">
              <IconFactory className="h-4 w-4" />
            </span>
            <p className="text-xs leading-relaxed text-muted sm:text-sm">
              <strong className="font-semibold text-text">
                Manufacturing Facility:
              </strong>{" "}
              {siteConfig.factory}
            </p>
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-gold-strong transition hover:text-text"
          >
            <IconMail className="h-3.5 w-3.5" />
            {siteConfig.email}
          </a>
        </Card>

        {/* Indore & Serviceable Madhya Pradesh Quick Directory */}
        <div className="mt-4 flex flex-col gap-3 rounded-lg border border-line bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-muted">
            <strong className="font-semibold text-text">
              Serviceable across Indore &amp; MP:
            </strong>{" "}
            Supplying schools, colleges, tournaments and corporates in Indore,
            Dewas, Ujjain, Pithampur, Mhow, Dhar, Khargone, Khandwa, Shajapur,
            Ratlam &amp; Bhopal.
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
            <Link
              href="/trophy-manufacturer-indore/"
              className="inline-flex min-h-[28px] items-center py-0.5 text-gold-strong transition hover:text-text"
            >
              Trophy Manufacturer Indore
            </Link>
            <Link
              href="/corporate-awards-indore/"
              className="inline-flex min-h-[28px] items-center py-0.5 text-gold-strong transition hover:text-text"
            >
              Corporate Awards
            </Link>
            <Link
              href="/sports-trophies-medals-indore/"
              className="inline-flex min-h-[28px] items-center py-0.5 text-gold-strong transition hover:text-text"
            >
              Sports &amp; Medals
            </Link>
            <Link
              href="/certificates/"
              className="inline-flex min-h-[28px] items-center py-0.5 text-gold-strong transition hover:text-text"
            >
              Certificates
            </Link>
            <Link
              href="/mementos-plaques-shields/"
              className="inline-flex min-h-[28px] items-center py-0.5 text-gold-strong transition hover:text-text"
            >
              Mementos &amp; Shields
            </Link>
            <Link
              href="/guides/"
              className="inline-flex min-h-[28px] items-center py-0.5 text-gold-strong transition hover:text-text"
            >
              Buyer Guides
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
