"use client";

import React from "react";
import { Button, Container, Heading } from "@/components/ui";
import { IconAlert, IconWhatsApp } from "@/components/Icons";
import { whatsappLink } from "@/data/siteConfig";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-line-gold bg-gold-tint text-gold-strong shadow-sm">
        <IconAlert className="h-6 w-6" />
      </div>
      <Heading as="h1" variant="h1" className="mt-5">
        Something went slightly off-script
      </Heading>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
        We ran into an unexpected error loading this view. Try refreshing below
        or message our Indore desk directly on WhatsApp.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button variant="gold" size="md" onClick={reset}>
          Try again
        </Button>
        <Button variant="secondary" size="md" href="/">
          Return home
        </Button>
        <Button
          variant="whatsapp"
          size="md"
          href={whatsappLink("Hi Trophy House, I'd like to enquire about your trophies.")}
          iconLeft={<IconWhatsApp className="h-4 w-4" />}
        >
          WhatsApp Desk
        </Button>
      </div>
    </Container>
  );
}
