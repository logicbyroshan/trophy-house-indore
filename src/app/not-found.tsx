import React from "react";
import Link from "next/link";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { IconWhatsApp } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-shell flex-col items-center justify-center px-4 py-16 text-center">
      <p className="eyebrow text-gold-strong">404 · Not Found</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-text sm:text-3xl">
        This page has left the podium
      </h1>
      <p className="mx-auto mt-4 max-w-md text-base text-muted">
        The design or page you're looking for doesn't exist, has moved, or might
        be a custom piece.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-semibold text-ink-deep shadow-md transition hover:bg-gold-bright"
        >
          Return to home
        </Link>
        <Link
          href="/search/"
          className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-surface px-6 text-sm font-semibold text-text shadow-sm transition hover:border-line-gold"
        >
          Search catalogue
        </Link>
        <a
          href={whatsappLink(
            "Hi Trophy House, I was looking for a page or product that wasn't found on the website."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-sm font-semibold text-text shadow-sm transition hover:border-line-gold"
        >
          <IconWhatsApp className="h-4 w-4 text-whatsapp" />
          Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}
