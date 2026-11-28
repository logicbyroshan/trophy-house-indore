import React from "react";
import { bandLabel } from "@/data/siteConfig";
import { Tooltip } from "./ui";

const BAND_SHORT_TEXT: Record<number, string> = {
  1: "Entry range",
  2: "Mid range",
  3: "Upper range",
  4: "Premium range",
};

interface PriceBandProps {
  band?: number | null;
  size?: "sm" | "lg";
  showTooltip?: boolean;
  className?: string;
}

export default function PriceBand({
  band,
  size = "sm",
  showTooltip = false,
  className = "",
}: PriceBandProps) {
  const fullLabel = bandLabel(band);

  if (!band) {
    return (
      <span
        className={`inline-flex min-h-[20px] items-center font-medium leading-none text-subtle ${
          size === "lg" ? "text-sm" : "text-[0.8125rem]"
        } ${className}`}
      >
        Price on enquiry
      </span>
    );
  }

  const shortText = BAND_SHORT_TEXT[band] ?? "Enquire for rate";

  const content = (
    <span
      className={`inline-flex min-h-[20px] items-center font-semibold leading-none text-gold-strong ${
        size === "lg" ? "text-sm" : "text-xs"
      } ${className}`}
      title={showTooltip ? undefined : fullLabel}
    >
      {shortText}
    </span>
  );

  if (showTooltip) {
    return <Tooltip content={fullLabel}>{content}</Tooltip>;
  }

  return content;
}
