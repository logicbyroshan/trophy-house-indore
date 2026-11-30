import React from "react";
import Link from "next/link";
import productsData from "@/data/products.json";
import { CATEGORIES } from "@/data/categories";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import BrandLogo from "./BrandLogo";
import { Button } from "./ui";
import type { Product } from "./ProductCard";
import { IconMapPin, IconPhone, IconMail, IconWhatsApp } from "./Icons";

const POPULAR_SEARCH_KEYWORDS: Array<{ label: string; href: string }> = [
  { label: "Trophy Manufacturer Indore", href: "/trophy-manufacturer-indore/" },
  { label: "Wooden Trophies Indore", href: "/wood-trophies/" },
  { label: "Acrylic Trophies", href: "/acrylic-trophies/" },
  { label: "ABS Metallic Trophies", href: "/abs-trophies/" },
  { label: "Metal Championship Cups", href: "/metal-trophies/" },
  { label: "Sports & Marathon Medals", href: "/sports-trophies-medals-indore/" },
  { label: "Pin & Magnetic Name Badges", href: "/badges/" },
  { label: "Corporate Recognition Awards", href: "/corporate-awards-indore/" },
  { label: "Certificates & Framed Plaques", href: "/certificates/" },
  { label: "Mementoes, Plaques & Shields", href: "/mementos-plaques-shields/" },
  { label: "Star Trophies", href: "/search/?q=star" },
  { label: "School Annual Day Trophies", href: "/bulk-corporate-orders/" },
  { label: "Trophy & Medal Buying Guides", href: "/guides/" },
  { label: "College Fest & Sports Trophies", href: "/search/?q=cup" },
  { label: "Sanwer Road Trophy Manufacturer", href: "/trophy-manufacturer-indore/" },
];

const allProducts = productsData as Product[];

const UNIQUE_NAMED_PRODUCTS: Product[] = (() => {
  const seen = new Set<string>();
  const list: Product[] = [];
  for (const p of allProducts) {
    const clean = p.name?.trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      list.push(p);
    }
  }
  return list;
})();

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="ink-band relative mt-auto text-on-ink">
      {/* Top Signature Champagne Gold Hairline */}
      <div
        aria-hidden="true"
        className="hairline-gold pointer-events-none absolute inset-x-0 top-0 h-px"
      />

      <div className="mx-auto max-w-shell px-4 pb-28 pt-14 sm:px-6 md:pb-14 md:pt-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label="TROPHY HOUSE — Home"
              className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <BrandLogo onInk />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-ink-muted">
              Trophy, medal and memento manufacturers in Indore. Three showrooms
              across the city and our own manufacturing facility on Sanwer Road.
            </p>
          </div>

          {/* Categories Links Column */}
          <div className="lg:col-span-2">
            <h2 className="eyebrow text-gold-bright">Categories</h2>
            <ul className="mt-3 space-y-1 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}/`}
                    className="flex min-h-[28px] items-center justify-between gap-2 py-0.5 text-on-ink-muted transition hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <span>{cat.title}</span>
                    <span className="nums text-xs text-on-ink-subtle">
                      {cat.count}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/bulk-corporate-orders/"
                  className="inline-flex min-h-[28px] items-center py-0.5 font-semibold text-gold-bright transition hover:text-gold-champagne"
                >
                  Bulk Orders →
                </Link>
              </li>
              <li>
                <Link
                  href="/search/"
                  className="inline-flex min-h-[28px] items-center py-0.5 text-on-ink-subtle transition hover:text-gold-bright"
                >
                  Search all 526 designs
                </Link>
              </li>
              <li>
                <Link
                  href="/trophy-manufacturer-indore/"
                  className="inline-flex min-h-[28px] items-center py-0.5 text-on-ink-subtle transition hover:text-gold-bright"
                >
                  Indore Trophy Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/"
                  className="inline-flex min-h-[28px] items-center py-0.5 text-on-ink-subtle transition hover:text-gold-bright"
                >
                  Buyer Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Showrooms & Factory Column */}
          <div className="lg:col-span-3">
            <h2 className="eyebrow text-gold-bright">
              Showrooms &amp; Factory
            </h2>
            <ul className="mt-4 space-y-4 text-sm">
              {siteConfig.showrooms.map((showroom, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                  <span>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        showroom.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <span className="block font-medium text-on-ink transition group-hover:text-gold-bright">
                        {showroom.name}
                        {showroom.tag && (
                          <span className="ml-1.5 text-xs font-normal text-gold-bright">
                            · {showroom.tag}
                          </span>
                        )}
                      </span>
                      <span className="block text-on-ink-subtle">
                        {showroom.address}
                      </span>
                    </a>
                  </span>
                </li>
              ))}
              <li className="flex gap-2.5">
                <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                <span>
                  <span className="block font-medium text-on-ink">
                    Manufacturing Facility
                  </span>
                  <span className="block text-on-ink-subtle">
                    {siteConfig.factory}
                  </span>
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h2 className="eyebrow text-gold-bright">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.phones.map((phone, idx) => (
                <li key={idx}>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="nums inline-flex items-center gap-2 text-on-ink-muted transition hover:text-gold-bright"
                  >
                    <IconPhone className="h-4 w-4 shrink-0 text-gold-bright" />
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-start gap-2 break-words text-[13px] text-on-ink-muted transition hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold xl:text-sm"
                >
                  <IconMail className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                  <span>
                    {siteConfig.email.split("@")[0]}@<wbr />
                    {siteConfig.email.split("@")[1]}
                  </span>
                </a>
              </li>
            </ul>

            <div className="mt-5">
              <Button
                href={whatsappLink(
                  "Hi Trophy House, I'd like to enquire about your trophies."
                )}
                variant="on-ink-outline"
                size="sm"
                iconLeft={
                  <IconWhatsApp className="h-3.5 w-3.5 text-whatsapp-bright" />
                }
              >
                WhatsApp Desk
              </Button>
            </div>
          </div>
        </div>

        {/* Popular Search Keywords & Product Names Directory */}
        <div className="mt-10 border-t border-on-ink-subtle/15 pt-8">
          <p className="eyebrow text-gold-bright">Popular searches &amp; keywords</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-on-ink-muted">
            {POPULAR_SEARCH_KEYWORDS.map((kw) => (
              <Link
                key={kw.label}
                href={kw.href}
                prefetch={false}
                className="inline-flex min-h-[26px] items-center py-0.5 transition hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {kw.label}
              </Link>
            ))}
          </div>

          <details className="mt-5 rounded-md border border-on-ink-subtle/15 bg-white/[0.02] px-4 py-3">
            <summary className="cursor-pointer select-none text-xs font-semibold tracking-wide text-on-ink-muted transition hover:text-gold-bright focus-visible:outline-none">
              All product names &amp; designs ({UNIQUE_NAMED_PRODUCTS.length} models)
            </summary>
            <div className="mt-3 flex flex-wrap gap-x-3.5 gap-y-1.5 border-t border-on-ink-subtle/15 pt-3 text-[11px] leading-relaxed text-on-ink-subtle">
              {UNIQUE_NAMED_PRODUCTS.map((p) => (
                <Link
                  key={`${p.categorySlug}/${p.slug}`}
                  href={`/${p.categorySlug}/${p.slug}/`}
                  prefetch={false}
                  className="inline-flex min-h-[26px] items-center py-0.5 transition hover:text-gold-bright"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </details>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-center gap-3 border-t border-on-ink-subtle/20 pt-6 text-xs text-on-ink-subtle sm:flex-row sm:justify-between">
          <p>© {currentYear} Trophy House Indore. All rights reserved.</p>
          <p>
            Pricing shared on enquiry · engraving, printing &amp; GST quoted
            separately.
          </p>
        </div>
      </div>
    </footer>
  );
}
