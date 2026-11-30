import React from "react";
import type { Metadata } from "next";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { buildFaqJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import BulkEnquiryBuilder from "@/components/BulkEnquiryBuilder";
import {
  Accordion,
  Button,
  Card,
  Container,
  Heading,
  Section,
  SectionHeader,
} from "@/components/ui";
import {
  IconWhatsApp,
  IconPhone,
  IconStar,
  IconFactory,
  IconEngrave,
  IconMapPin,
  IconArrowRight,
  IconMail,
} from "@/components/Icons";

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
  twitter: {
    card: "summary_large_image",
    title: "Bulk & Corporate Trophy Orders Indore — Trophy House",
    description:
      "Factory-direct trophy, medal, badge and corporate memento supply in Indore with custom engraving and bulk quotes.",
  },
};

const PILLARS = [
  {
    icon: IconFactory,
    title: "Manufactured in-house",
    description:
      "Produced at our own Sanwer Road facility — factory-direct pricing and delivery schedules stay under one roof.",
  },
  {
    icon: IconEngrave,
    title: "Engraving & branding",
    description:
      "Custom laser engraving, colour UV printing and metallic plates for your institution crest, brand logo and winner names.",
  },
  {
    icon: IconMapPin,
    title: "Sample viewing in Indore",
    description:
      "Visit any of our 3 Indore showrooms to inspect physical weight, finish and sizing before confirming your order.",
  },
];

const EVENT_TYPES = [
  {
    num: "01",
    title: "Annual day & sports day",
    description:
      "Class-wise trophies, position medals and participation mementoes packed cleanly for school annual functions and sports meets.",
  },
  {
    num: "02",
    title: "Employee recognition",
    description:
      "Long-service awards, quarterly performer trophies and executive farewell mementoes carrying your company identity.",
  },
  {
    num: "03",
    title: "College fests & competitions",
    description:
      "Custom ribbon medals, championship shields and rolling trophies for inter-college cultural, academic and technical events.",
  },
  {
    num: "04",
    title: "Sports tournaments & marathons",
    description:
      "Event medals, metal winner cups and podium trophies supplied in coordinated sets across divisions and age groups.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Tell us the occasion",
    description:
      "Share your event type, approximate quantity and preferred categories via our quote builder, WhatsApp or a direct call.",
  },
  {
    step: "02",
    title: "We suggest & quote",
    description:
      "We shortlist suitable designs from our 526-piece catalogue with quantity-based pricing and customisation options.",
  },
  {
    step: "03",
    title: "Sample & artwork review",
    description:
      "Inspect physical samples at any Indore showroom and review engraving or logo branding details before production.",
  },
  {
    step: "04",
    title: "Production & dispatch",
    description:
      "Manufactured and finished at our Sanwer Road facility, checked for quality and packed for showroom pickup or delivery.",
  },
];

const BULK_FAQS = [
  {
    id: "moq",
    title: "How does quantity pricing work for institutional and corporate orders?",
    content:
      "We supply everything from small executive recognition sets to full-scale annual functions and tournaments. Share your approximate piece count and event requirements on WhatsApp or by phone, and our Indore desk will send an itemized quantity quotation.",
  },
  {
    id: "turnaround",
    title: "How are production timelines scheduled for customised orders?",
    content:
      "Because manufacturing and engraving are handled in-house at our Sanwer Road facility, timelines are planned directly around your event date, order volume and engraving or colour-print specifications. Share your event date early so we can lock your production slot.",
  },
  {
    id: "mixed",
    title: "Can we mix trophies, medals and badges in a single order?",
    content:
      "Yes. Many annual days, college fests and corporate meets combine wooden or acrylic chief-guest mementoes, metal winner cups, participation medals and volunteer badges under one consolidated quotation.",
  },
  {
    id: "gst",
    title: "Are engraving, printing and GST shown clearly on quotations?",
    content:
      "Yes. Institutional, school, college and corporate enquiries receive transparent quotations where custom engraving, colour printing and applicable GST are quoted clearly alongside unit rates.",
  },
];

export default function BulkOrdersPage() {
  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");
  const faqJsonLd = buildFaqJsonLd(
    BULK_FAQS.map((item) => ({
      question: item.title,
      answer: typeof item.content === "string" ? item.content : "",
    })),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* 1. EXECUTIVE HERO SECTION */}
      <section className="ink-band relative overflow-hidden text-on-ink">
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 top-0 h-px"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[-8%] h-[28rem] w-[28rem] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(212,175,55,0.28) 0%, transparent 72%)",
          }}
        />
        <Container className="relative py-11 md:py-16 lg:py-20">
          <Breadcrumbs
            onInk
            items={[
              { label: "Home", href: "/" },
              { label: "Bulk & Corporate Orders" },
            ]}
          />

          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow flex items-center gap-2.5 text-gold-bright">
                  <IconStar className="h-4 w-4" />
                  Bulk &amp; corporate
                </p>
                <span className="inline-flex items-center rounded-[6px] border border-gold-bright/35 bg-gold/15 px-3 py-0.5 text-[11px] font-semibold tracking-[0.04em] text-gold-champagne">
                  Factory direct · Sanwer Road
                </span>
              </div>
              <Heading
                as="h1"
                variant="display"
                className="mt-4 max-w-[16ch] text-on-ink"
              >
                One event, hundreds of awards,{" "}
                <em className="not-italic text-gradient-gold">
                  one point of contact
                </em>
              </Heading>
              <p className="mt-5 max-w-2xl text-body-lg text-on-ink-muted">
                Trophy House supplies schools, colleges, corporates and event
                organisers across Indore — customised with your engraving,
                handled end-to-end, and delivered on schedule.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Button
                href="#quote-builder"
                variant="gold"
                size="lg"
                iconRight={
                  <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                }
              >
                Build a quick quote
              </Button>
              <Button
                href={`tel:${cleanPhone}`}
                variant="on-ink-outline"
                size="lg"
                iconLeft={<IconPhone className="h-4 w-4 text-gold-bright" />}
                className="nums"
              >
                Call {siteConfig.phones[0]}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. THREE CORE PILLARS */}
      <section className="border-b border-line bg-bg-alt">
        <Container className="grid gap-6 py-9 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-line-gold bg-gold-tint text-gold-strong shadow-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold text-text">
                    {pillar.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </span>
                </span>
              </div>
            );
          })}
        </Container>
      </section>

      {/* 3. EVENT TYPES */}
      <Section tone="default">
        <SectionHeader
          eyebrow="What we supply"
          title="Built for the events Indore runs every year"
          description="From inter-school sports meets to executive recognition nights, we pair consistent craftsmanship with reliable coordination."
        />

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {EVENT_TYPES.map((evt) => (
            <Card key={evt.num} variant="interactive" padding="md">
              <span className="nums text-xs font-semibold tracking-[0.14em] text-gold-strong">
                {evt.num}
              </span>
              <Heading as="h3" variant="h3" className="mt-2">
                {evt.title}
              </Heading>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {evt.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 4. WORKFLOW / HOW IT WORKS */}
      <Section tone="alt">
        <SectionHeader
          eyebrow="How it works"
          title="From first message to delivered awards"
        />

        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {WORKFLOW_STEPS.map((item) => (
            <li key={item.step} className="relative flex flex-col">
              <span className="nums font-display text-display-lg text-gold-strong">
                {item.step}
              </span>
              <span
                aria-hidden="true"
                className="hairline-gold mt-3 block h-px w-full"
              />
              <h3 className="mt-4 text-base font-semibold text-text">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 5. INTERACTIVE QUICK QUOTE BUILDER */}
      <Section id="quote-builder" tone="default">
        <BulkEnquiryBuilder />
      </Section>

      {/* 6. CORPORATE FAQ ACCORDION + DIRECT EMAIL DESK */}
      <Section tone="alt" spacing="default">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="Common questions"
              title="Bulk ordering details"
              description="Everything institutional and corporate buyers typically ask before placing a bulk order."
            />
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Button
                href={whatsappLink(
                  "Hi Trophy House, I have a quick question about a bulk order."
                )}
                variant="whatsapp"
                size="md"
                iconLeft={<IconWhatsApp className="h-4 w-4" />}
              >
                Ask on WhatsApp
              </Button>
              <Button
                href={`mailto:${siteConfig.email}`}
                variant="secondary"
                size="md"
                iconLeft={<IconMail className="h-4 w-4 text-gold-strong" />}
              >
                Email Desk
              </Button>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={BULK_FAQS} defaultOpenId="moq" />
          </div>
        </div>
      </Section>
    </>
  );
}
