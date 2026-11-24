import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import productsData from "@/data/products.json";
import { CATEGORIES } from "@/data/categories";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import ProductCard, { Product } from "@/components/ProductCard";
import ProtectedImage from "@/components/ProtectedImage";
import {
  IconArrowRight,
  IconWhatsApp,
  IconMapPin,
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

// Bestseller IDs: 3003, 3005, 3006, 3017, 3019, 3028, 3041, 3042
const bestsellerIds = [3003, 3005, 3006, 3017, 3019, 3028, 3041, 3042];
const bestSellers = bestsellerIds
  .map((id) => allProducts.find((p) => p.productNo === id))
  .filter((p): p is Product => Boolean(p));

// Featured IDs: 3023, 3024, 3037, 3038, 3043, 3069, 3070, 3074
const featuredIds = [3023, 3024, 3037, 3038, 3043, 3069, 3070, 3074];
const featuredPieces = featuredIds
  .map((id) => allProducts.find((p) => p.productNo === id))
  .filter((p): p is Product => Boolean(p));

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="ink-band relative overflow-hidden text-on-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        />
        <div className="mx-auto grid max-w-shell items-center gap-10 px-4 pb-10 pt-14 md:px-6 md:pb-20 md:pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-24">
          <div className="reveal lg:col-span-7">
            <p className="eyebrow flex items-center gap-2.5 text-gold-bright">
              <span className="h-px w-8 bg-gold-bright/70" />
              Made in Indore
            </p>
            <h1 className="mt-5 max-w-[15ch] font-display text-2xl font-semibold leading-[1.02] text-on-ink">
              Awards worthy of the{" "}
              <em className="not-italic text-gradient-gold">achievement</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-on-ink-muted">
              Wood, acrylic, ABS and metal trophies, medals, badges and mementoes —
              manufactured in our own Sanwer Road factory and supplied to schools,
              colleges, corporates and sporting events across Madhya Pradesh.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#categories"
                className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-gold px-7 text-base font-semibold text-ink-deep shadow-md transition duration-300 hover:bg-gold-bright active:scale-[0.98]"
              >
                Browse the catalogue
                <IconArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href={whatsappLink(
                  "Hi Trophy House, I'd like to know more about your trophies and pricing."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-on-ink-subtle/40 px-7 text-base font-semibold text-on-ink transition duration-300 hover:border-gold hover:bg-white/5 active:scale-[0.98]"
              >
                <IconWhatsApp className="h-[19px] w-[19px] text-whatsapp" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>

          {/* Hero Right Visual Plinth */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto flex aspect-[5/4] w-full max-w-[30rem] items-end justify-center sm:aspect-square md:max-w-[24rem] lg:max-w-[30rem]">
              <div
                aria-hidden="true"
                className="plinth-ink absolute inset-0 rounded-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-[9%] rounded-full border border-gold/20"
              />
              <div
                aria-hidden="true"
                className="absolute inset-[22%] rounded-full border border-gold/10"
              />
              <div className="absolute bottom-[5%] left-1/2 h-[96%] w-[98%] -translate-x-1/2">
                <ProtectedImage
                  src="https://ik.imagekit.io/trophyhouseindore/products/6009.png"
                  alt="Metal Cup DM"
                  fill
                  priority
                  sizes="(max-width: 640px) 360px, (max-width: 1024px) 480px, 600px"
                  className="object-contain object-bottom drop-shadow-2xl"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-x-[16%] bottom-[10%] h-4 rounded-[50%] bg-black/40 blur-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. DIFFERENTIATORS STRIP */}
      <section className="border-b border-line bg-bg-alt">
        <div className="mx-auto grid max-w-shell grid-cols-2 gap-x-4 gap-y-6 px-4 py-8 md:grid-cols-4 md:px-6 md:py-9">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-gold bg-gold-tint text-gold-strong">
              <svg
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <path d="M3.5 20.5h17M4.5 20.5V10l5 3.2V10l5 3.2V6.5h5v14" />
              </svg>
            </span>
            <span>
              <span className="block text-sm font-semibold text-text">
                Own manufacturing
              </span>
              <span className="block text-xs text-subtle">
                Factory on Sanwer Road
              </span>
            </span>
          </div>

          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-gold bg-gold-tint text-gold-strong">
              <svg
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <path d="m14.8 4.6 4.6 4.6M4 20l1.1-4.2L16.2 4.7a1.9 1.9 0 0 1 2.7 0l.4.4a1.9 1.9 0 0 1 0 2.7L8.2 18.9 4 20Z" />
              </svg>
            </span>
            <span>
              <span className="block text-sm font-semibold text-text">
                Custom engraving
              </span>
              <span className="block text-xs text-subtle">
                Names, logos, dates
              </span>
            </span>
          </div>

          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-gold bg-gold-tint text-gold-strong">
              <svg
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <path d="M2.8 6.5h10.4v9.8H2.8zM13.2 10h3.9l3.1 3v3.3h-7z" />
                <circle cx="7" cy="18.2" r="1.8" />
                <circle cx="17" cy="18.2" r="1.8" />
              </svg>
            </span>
            <span>
              <span className="block text-sm font-semibold text-text">
                Bulk supply
              </span>
              <span className="block text-xs text-subtle">
                Schools &amp; corporates
              </span>
            </span>
          </div>

          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-gold bg-gold-tint text-gold-strong">
              <svg
                aria-hidden="true"
                className="h-[18px] w-[18px]"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.6" />
              </svg>
            </span>
            <span>
              <span className="block text-sm font-semibold text-text">
                3 showrooms
              </span>
              <span className="block text-xs text-subtle">Across Indore</span>
            </span>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY */}
      <section className="bg-bg" id="categories">
        <div className="mx-auto max-w-shell px-4 py-14 md:px-6 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div className="max-w-2xl">
              <p className="eyebrow flex items-center gap-2.5 text-gold-strong">
                <span className="h-px w-7 bg-gold-strong/60" />
                The catalogue
              </p>
              <h2 className="mt-3 font-display text-xl font-semibold leading-tight text-text">
                Shop by category
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-muted">
                526 designs across six families — every piece can be engraved and
                supplied in quantity.
              </p>
            </div>
          </div>

          <div className="mt-9 md:mt-11">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/${cat.slug}/`}
                  className="card-lift group relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-sm"
                >
                  <div className="plinth relative aspect-[5/4] w-full">
                    <Image
                      src={`https://ik.imagekit.io/trophyhouseindore/products/${cat.featuredImage}?tr=f-auto,q-80,w-400`}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-contain p-6 transition-transform duration-500 ease-ease group-hover:scale-105 sm:p-8"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-line-soft px-4 py-3.5">
                    <span>
                      <span className="block font-display text-base font-semibold leading-tight text-text transition group-hover:text-gold-strong sm:text-lg">
                        {cat.title}
                      </span>
                      <span className="nums mt-0.5 block text-xs text-subtle">
                        {cat.count} designs
                      </span>
                    </span>
                    <IconArrowRight className="h-4 w-4 shrink-0 text-subtle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold-strong" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BEST SELLERS */}
      <section className="border-y border-line bg-bg-alt">
        <div className="mx-auto max-w-shell px-4 py-14 md:px-6 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <p className="eyebrow flex items-center gap-2.5 text-gold-strong">
                <span className="h-px w-7 bg-gold-strong/60" />
                Most requested
              </p>
              <h2 className="mt-3 font-display text-xl font-semibold leading-tight text-text">
                Best sellers
              </h2>
              <p className="mt-2 text-sm text-muted">
                The designs Indore orders again and again — ready to engrave.
              </p>
            </div>
            <Link
              href="/wood-trophies/"
              className="text-sm font-semibold text-gold-strong transition hover:text-text"
            >
              See all wood trophies →
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {bestSellers.map((product, idx) => (
              <ProductCard
                key={product.productNo}
                product={product}
                priority={idx < 4}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. BULK & CORPORATE QUOTE BANNER */}
      <section className="ink-band relative overflow-hidden text-on-ink">
        <div className="mx-auto grid max-w-shell items-center gap-8 px-4 py-14 md:px-6 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow flex items-center gap-2.5 text-gold-bright">
              <span className="h-px w-8 bg-gold-bright/70" />
              Bulk &amp; corporate
            </p>
            <h2 className="mt-3 font-display text-xl font-semibold leading-tight text-on-ink">
              Annual day, sports meet or employee awards?
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-on-ink-muted">
              Mixed categories, custom engraving, your logo, your dates — and
              quantity pricing. Tell us the occasion and the numbers, and we'll
              quote you directly.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-start xl:flex-row">
            <Link
              href="/bulk-corporate-orders/"
              className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-semibold text-ink-deep shadow-md transition hover:bg-gold-bright active:scale-[0.98]"
            >
              Request a bulk quote
            </Link>
            <a
              href={whatsappLink(
                "Hi, I'd like a quote for a bulk/corporate trophy order. Occasion: ___ Quantity: ___"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-on-ink-subtle/40 px-6 text-sm font-semibold text-on-ink transition hover:border-gold hover:bg-white/5 active:scale-[0.98]"
            >
              <IconWhatsApp className="h-4 w-4 text-whatsapp" />
              Message us now
            </a>
          </div>
        </div>
      </section>

      {/* 6. FEATURED PIECES */}
      <section className="bg-bg">
        <div className="mx-auto max-w-shell px-4 py-14 md:px-6 md:py-20">
          <div>
            <p className="eyebrow flex items-center gap-2.5 text-gold-strong">
              <span className="h-px w-7 bg-gold-strong/60" />
              Handpicked
            </p>
            <h2 className="mt-3 font-display text-xl font-semibold leading-tight text-text">
              Featured pieces
            </h2>
            <p className="mt-2 text-sm text-muted">
              Mementoes and statement awards from across the catalogue.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {featuredPieces.map((product) => (
              <ProductCard key={product.productNo} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. SHOWROOMS SECTION */}
      <section className="border-y border-line bg-bg-alt">
        <div className="mx-auto max-w-shell px-4 py-14 md:px-6 md:py-20">
          <div>
            <p className="eyebrow flex items-center gap-2.5 text-gold-strong">
              <span className="h-px w-7 bg-gold-strong/60" />
              Come and see
            </p>
            <h2 className="mt-3 font-display text-xl font-semibold leading-tight text-text">
              Three showrooms in Indore
            </h2>
            <p className="mt-2 text-sm text-muted">
              Handle the pieces, check the finish, and talk through your
              engraving in person.
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3 md:gap-5">
            {siteConfig.showrooms.map((showroom, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6 shadow-sm transition hover:border-line-gold"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-text">
                      {showroom.name}
                    </h3>
                    {showroom.tag && (
                      <span className="rounded-full bg-gold-tint px-2.5 py-0.5 text-xs font-semibold text-gold-strong border border-line-gold">
                        {showroom.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {showroom.address}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-line-soft">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      showroom.address
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-strong transition hover:text-text"
                  >
                    <IconMapPin className="h-3.5 w-3.5" />
                    Get directions →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
