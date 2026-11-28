import React from "react";
import Button from "./Button";
import { IconSearch, IconWhatsApp } from "@/components/Icons";
import { whatsappLink } from "@/data/siteConfig";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  showWhatsAppHelp?: boolean;
  className?: string;
}

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  showWhatsAppHelp = true,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`rounded-xl border border-dashed border-line-gold/70 bg-surface-2/70 px-6 py-16 text-center ${className}`}
    >
      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-sm border border-line-gold bg-gold-tint text-gold-strong">
        <IconSearch className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-display text-display-lg text-text">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
        {description}
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {actionLabel && onAction && (
          <Button variant="secondary" size="md" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
        {showWhatsAppHelp && (
          <Button
            variant="whatsapp"
            size="md"
            href={whatsappLink(
              "Hi Trophy House, I'm looking for a specific trophy design and would like to share a reference."
            )}
            iconLeft={<IconWhatsApp className="h-4 w-4" />}
          >
            Send reference on WhatsApp
          </Button>
        )}
      </div>
    </div>
  );
}
