import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import BrandLogo from "./BrandLogo";
import { Badge, Button } from "./ui";
import { IconMapPin, IconPhone, IconMail, IconWhatsApp } from "./Icons";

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

            <div className="mt-6 flex flex-wrap gap-1.5">
              {[
                "Wood & MDF",
                "Acrylic",
                "ABS Metallic",
                "Metal Cups",
                "Medals",
                "Badges",
              ].map((tag) => (
                <Badge key={tag} variant="on-ink" size="sm">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Catalogue Links Column */}
          <div className="lg:col-span-2">
            <h2 className="eyebrow text-gold-bright">Catalogue</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}/`}
                    className="text-on-ink-muted transition hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/bulk-corporate-orders/"
                  className="font-semibold text-gold-bright transition hover:text-gold-champagne"
                >
                  Bulk Orders →
                </Link>
              </li>
              <li>
                <Link
                  href="/search/"
                  className="text-on-ink-subtle transition hover:text-gold-bright"
                >
                  Search all 526 designs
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

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-center gap-3 border-t border-on-ink-subtle/20 pt-6 text-xs text-on-ink-subtle sm:flex-row sm:justify-between">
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
