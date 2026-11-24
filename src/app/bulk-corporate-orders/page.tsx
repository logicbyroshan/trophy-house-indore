import React from "react";
import type { Metadata } from "next";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import Breadcrumbs from "@/components/Breadcrumbs";
import { IconWhatsApp, IconPhone } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Bulk & Corporate Trophy Orders Indore",
  description:
    "Supply of bulk trophies, medals, mementoes and badges for corporate events, annual functions and sports meets across Indore and Madhya Pradesh.",
  alternates: {
    canonical: `${siteConfig.url}/bulk-corporate-orders/`,
  },
  openGraph: {
    title: "Bulk & Corporate Trophy Orders Indore — Trophy House",
    description:
      "Factory-direct manufacturing, custom logo engraving, and quantity pricing for schools, colleges and corporates.",
    url: `${siteConfig.url}/bulk-corporate-orders/`,
  },
};

export default function BulkOrdersPage() {
  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="ink-band text-on-ink">
        <div className="mx-auto max-w-shell px-4 py-12 md:px-6 md:py-16">
          <div className="[&_a]:text-on-ink-subtle [&_span]:text-on-ink-subtle">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Bulk & Corporate Orders" },
              ]}
            />
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-2.5 text-gold-bright">
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3.2 13.9 9l6 .4-4.6 3.9 1.5 5.8-4.8-3.2-4.8 3.2 1.5-5.8L4.1 9.4l6-.4Z" />
                </svg>
                Bulk &amp; corporate
              </p>
              <h1 className="mt-4 max-w-[18ch] font-display text-xl font-semibold leading-tight text-on-ink">
                One event, hundreds of awards, one point of contact
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-ink-muted">
                Trophy House supplies schools, colleges, corporates and event
                organisers across Indore — customised with your engraving,
                handled end-to-end, and delivered on schedule.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <a
                href={whatsappLink(
                  "Hi Trophy House, I'd like a quote for a bulk/corporate order. Occasion: ___ Quantity: ___ Budget per piece: ___"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 text-base font-semibold text-white shadow-md transition hover:brightness-95 active:scale-[0.98]"
              >
                <IconWhatsApp className="h-[22px] w-[22px]" />
                Enquire on WhatsApp
              </a>
              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-on-ink-subtle/40 px-6 text-sm font-semibold text-on-ink transition hover:border-gold hover:bg-white/5"
              >
                <IconPhone className="h-4 w-4 text-gold-strong" />
                Call {siteConfig.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE CORE PILLARS */}
      <section className="border-b border-line bg-bg-alt">
        <div className="mx-auto grid max-w-shell gap-6 px-4 py-9 md:grid-cols-3 md:px-6">
          <div className="flex gap-3.5">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-gold bg-gold-tint text-gold-strong">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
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
              <span className="block font-semibold text-text">
                Manufactured in-house
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                No middleman, so pricing and timelines stay in our control.
              </span>
            </span>
          </div>

          <div className="flex gap-3.5">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-gold bg-gold-tint text-gold-strong">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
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
              <span className="block font-semibold text-text">
                Engraving &amp; branding
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                Laser engraving, colour UV printing, and metal foils for crisp
                finishes.
              </span>
            </span>
          </div>

          <div className="flex gap-3.5">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-gold bg-gold-tint text-gold-strong">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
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
              <span className="block font-semibold text-text">
                Sample viewing
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                Drop into any of our 3 Indore showrooms to inspect samples before
                confirming.
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* 3. EVENT TYPES */}
      <section className="mx-auto max-w-shell px-4 py-14 md:px-6 md:py-20">
        <p className="eyebrow flex items-center gap-2.5 text-gold-strong">
          <span className="h-px w-7 bg-gold-strong/60" />
          What we supply
        </p>
        <h2 className="mt-3 font-display text-xl font-semibold leading-tight text-text">
          Built for the events Indore runs every year
        </h2>

        <div className="mt-9 grid gap-3 sm:grid-cols-2 sm:gap-4">
          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm transition hover:border-line-gold">
            <h3 className="font-display text-lg font-semibold text-text">
              Annual day &amp; sports day
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Class-wise trophies, position medals and participation mementoes,
              delivered before the date.
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm transition hover:border-line-gold">
            <h3 className="font-display text-lg font-semibold text-text">
              Employee recognition
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Long-service awards, quarterly winners and farewell mementoes
              carrying your logo.
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm transition hover:border-line-gold">
            <h3 className="font-display text-lg font-semibold text-text">
              College fests &amp; competitions
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Medals with ribbons, shields and rolling trophies for
              inter-college events.
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 shadow-sm transition hover:border-line-gold">
            <h3 className="font-display text-lg font-semibold text-text">
              Sports tournaments &amp; marathons
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Finisher medals in custom dies, winner cups and podium trophies in
              high volumes.
            </p>
          </div>
        </div>
      </section>

      {/* 4. WORKFLOW / HOW IT WORKS */}
      <section className="border-y border-line bg-bg-alt">
        <div className="mx-auto max-w-shell px-4 py-14 md:px-6 md:py-20">
          <p className="eyebrow flex items-center gap-2.5 text-gold-strong">
            <span className="h-px w-7 bg-gold-strong/60" />
            How it works
          </p>
          <h2 className="mt-3 font-display text-xl font-semibold leading-tight text-text">
            From first message to delivered awards
          </h2>

          <ol className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            <li className="relative">
              <span className="nums font-display text-lg font-semibold text-gold-strong">
                01
              </span>
              <span className="mt-3 block h-px w-full bg-line" />
              <h3 className="mt-4 font-semibold text-text">
                Tell us the occasion
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Share the event, approximate quantity and your budget range on
                WhatsApp or over a call.
              </p>
            </li>

            <li className="relative">
              <span className="nums font-display text-lg font-semibold text-gold-strong">
                02
              </span>
              <span className="mt-3 block h-px w-full bg-line" />
              <h3 className="mt-4 font-semibold text-text">
                We suggest &amp; quote
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                We send options from the catalogue with quantity pricing, plus
                engraving costs and timelines.
              </p>
            </li>

            <li className="relative">
              <span className="nums font-display text-lg font-semibold text-gold-strong">
                03
              </span>
              <span className="mt-3 block h-px w-full bg-line" />
              <h3 className="mt-4 font-semibold text-text">
                Sample &amp; proof approval
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Check samples at our showroom and approve digital mockups of the
                engraving before production begins.
              </p>
            </li>

            <li className="relative">
              <span className="nums font-display text-lg font-semibold text-gold-strong">
                04
              </span>
              <span className="mt-3 block h-px w-full bg-line" />
              <h3 className="mt-4 font-semibold text-text">
                Production &amp; delivery
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Manufactured, checked, boxed, and made ready for pickup or
                delivery to your venue.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* 5. BOTTOM CTA SECTION */}
      <section className="mx-auto max-w-shell px-4 py-14 md:px-6 md:py-20">
        <div className="ink-band overflow-hidden rounded-xl px-6 py-12 text-on-ink md:px-12 md:py-14">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-xl font-semibold leading-tight text-on-ink">
              Tell us what you need
            </h2>
            <p className="mt-4 text-base leading-relaxed text-on-ink-muted">
              Share the occasion, approximate quantity and any customisation —
              names, logo, dates — and we'll come back with pricing and a
              turnaround time.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={whatsappLink(
                  "Hi Trophy House, I'd like a quote for a bulk/corporate order. Occasion: ___ Quantity: ___ Budget per piece: ___"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-full bg-whatsapp px-7 text-base font-semibold text-white shadow-md transition duration-300 hover:brightness-95 active:scale-[0.98]"
              >
                <IconWhatsApp className="h-[22px] w-[22px]" />
                Enquire on WhatsApp
              </a>
              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-on-ink-subtle/40 px-7 text-base font-semibold text-on-ink transition hover:border-gold hover:bg-white/5 active:scale-[0.98]"
              >
                <IconPhone className="h-4 w-4 text-gold-strong" />
                Call {siteConfig.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
