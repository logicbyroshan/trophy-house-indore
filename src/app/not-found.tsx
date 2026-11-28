import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { whatsappLink } from "@/data/siteConfig";
import { Button, Container, Divider, Heading } from "@/components/ui";
import { IconWhatsApp, IconSearch, IconArrowRight } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.22) 0%, transparent 72%)",
        }}
      />
      <Container className="relative flex min-h-[64vh] flex-col items-center justify-center py-16 text-center">
        <p className="eyebrow flex items-center gap-3 text-gold-strong">
          <span aria-hidden="true" className="h-px w-7 bg-gold/60" />
          404 · Not Found
          <span aria-hidden="true" className="h-px w-7 bg-gold/60" />
        </p>
        <Heading as="h1" variant="display" className="mt-4 max-w-[16ch]">
          This page has left the podium
        </Heading>
        <p className="mx-auto mt-4 max-w-md text-body-lg text-muted">
          The design or page you&apos;re looking for doesn&apos;t exist, has
          moved, or might be a custom piece made to order.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            href="/"
            variant="gold"
            size="lg"
            iconRight={<IconArrowRight className="h-4 w-4" />}
          >
            Return to home
          </Button>
          <Button
            href="/search/"
            variant="secondary"
            size="lg"
            iconLeft={<IconSearch className="h-4 w-4 text-gold-strong" />}
          >
            Search 526 designs
          </Button>
          <Button
            href={whatsappLink(
              "Hi Trophy House, I was looking for a page or product that wasn't found on the website."
            )}
            variant="whatsapp"
            size="lg"
            iconLeft={<IconWhatsApp className="h-4 w-4" />}
          >
            Ask on WhatsApp
          </Button>
        </div>

        {/* Quick Category Recovery Links */}
        <div className="mt-12 w-full max-w-2xl">
          <Divider variant="gold" />
          <p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-subtle">
            Or browse an award family directly
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}/`}
                className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-surface px-4 py-2 text-xs font-medium text-muted shadow-sm transition hover:border-line-gold hover:bg-gold-tint hover:text-gold-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span>{cat.title}</span>
                <span className="nums text-[11px] text-subtle">
                  {cat.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
