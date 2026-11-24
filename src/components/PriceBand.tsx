import React from "react";
import { bandLabel, PRICE_BAND_MAX } from "@/data/siteConfig";

interface PriceBandProps {
  band?: number | null;
  size?: "sm" | "lg";
  className?: string;
}

export default function PriceBand({
  band,
  size = "sm",
  className = "",
}: PriceBandProps) {
  const label = bandLabel(band);

  if (!band) {
    return (
      <span className={`text-subtle text-[0.8125rem] ${className}`}>
        Price on enquiry
      </span>
    );
  }

  const fontSizeClass = size === "lg" ? "text-xl" : "text-[1.05rem]";

  return (
    <span
      className={`inline-flex items-baseline gap-[0.14em] ${className}`}
      title={label}
    >
      <span className="sr-only">{label}</span>
      {Array.from({ length: PRICE_BAND_MAX }, (_, i) => {
        const active = i < band;
        return (
          <span
            key={i}
            aria-hidden="true"
            className={`nums font-semibold leading-none ${fontSizeClass} ${
              active ? "text-gold-strong" : "text-subtle/30"
            }`}
          >
            ₹
          </span>
        );
      })}
    </span>
  );
}
