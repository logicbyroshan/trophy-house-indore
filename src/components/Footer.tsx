import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/data/categories";
import { siteConfig } from "@/data/siteConfig";
import { IconMapPin, IconPhone, IconMail } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="ink-band mt-auto text-on-ink">
      <div className="mx-auto max-w-shell px-4 pb-28 pt-14 md:px-6 md:pb-14 md:pt-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <span className="flex items-center gap-2.5 logo-on-ink">
              <Image
                src="/logo.png"
                alt=""
                width={200}
                height={200}
                loading="eager"
                decoding="async"
                aria-hidden="true"
                className="h-11 w-11 shrink-0 object-contain"
              />
              <span className="flex min-w-0 flex-col leading-none">
                <span className="logo-name whitespace-nowrap text-[1.05rem] leading-none tracking-[0.02em]">
                  TROPHY HOUSE
                </span>
                <span className="logo-tagline mt-1 whitespace-nowrap text-[0.7rem] leading-none tracking-[0.02em]">
                  A Mark of Quality Awards
                </span>
              </span>
            </span>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-ink-muted">
              Trophy, medal and memento manufacturers in Indore since inception.
              Three showrooms across the city and our own manufacturing plant on
              Sanwer Road.
            </p>

            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-on-ink-subtle/30 px-3 py-1 text-on-ink-subtle">
                Wood & MDF
              </span>
              <span className="rounded-full border border-on-ink-subtle/30 px-3 py-1 text-on-ink-subtle">
                Acrylic
              </span>
              <span className="rounded-full border border-on-ink-subtle/30 px-3 py-1 text-on-ink-subtle">
                ABS Metallic
              </span>
              <span className="rounded-full border border-on-ink-subtle/30 px-3 py-1 text-on-ink-subtle">
                Metal Cups
              </span>
              <span className="rounded-full border border-on-ink-subtle/30 px-3 py-1 text-on-ink-subtle">
                Medals
              </span>
              <span className="rounded-full border border-on-ink-subtle/30 px-3 py-1 text-on-ink-subtle">
                Badges
              </span>
            </div>
          </div>

          {/* Catalogue Links Column */}
          <div className="md:col-span-2">
            <h2 className="eyebrow text-gold-bright">Catalogue</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}/`}
                    className="text-on-ink-muted transition hover:text-gold-bright"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/bulk-corporate-orders/"
                  className="font-medium text-gold transition hover:text-gold-bright"
                >
                  Bulk Orders →
                </Link>
              </li>
            </ul>
          </div>

          {/* Showrooms & Factory Column */}
          <div className="md:col-span-4">
            <h2 className="eyebrow text-gold-bright">Showrooms & Factory</h2>
            <ul className="mt-4 space-y-4 text-sm">
              {siteConfig.showrooms.map((showroom, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    <span className="block font-medium text-on-ink">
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
                  </span>
                </li>
              ))}
              <li className="flex gap-2.5">
                <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  <span className="block font-medium text-on-ink">Factory</span>
                  <span className="block text-on-ink-subtle">
                    {siteConfig.factory}
                  </span>
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-2">
            <h2 className="eyebrow text-gold-bright">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.phones.map((phone, idx) => (
                <li key={idx}>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="nums inline-flex items-center gap-2 text-on-ink-muted transition hover:text-gold-bright"
                  >
                    <IconPhone className="h-4 w-4 shrink-0 text-gold" />
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-start gap-2 break-all text-on-ink-muted transition hover:text-gold-bright"
                >
                  <IconMail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="mt-12 flex flex-col items-center gap-3 border-t border-on-ink-subtle/20 pt-6 text-xs text-on-ink-subtle sm:flex-row sm:justify-between">
          <p>© {currentYear} Trophy House Indore. All rights reserved.</p>
          <p>
            Pricing shared on enquiry · engraving, printing & GST quoted separately.
          </p>
        </div>
      </div>
    </footer>
  );
}
