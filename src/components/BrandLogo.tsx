import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  compact?: boolean;
  onInk?: boolean;
  className?: string;
}

export default function BrandLogo({
  compact = false,
  onInk = false,
  className = "",
}: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 sm:gap-2.5 ${onInk ? "logo-on-ink" : ""} ${className}`}
    >
      <Image
        src="/logo.png"
        alt=""
        width={200}
        height={200}
        sizes="44px"
        loading="eager"
        decoding="async"
        aria-hidden="true"
        className={`${
          compact ? "h-9 w-9" : "h-9 w-9 sm:h-11 sm:w-11"
        } shrink-0 object-contain`}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`logo-name whitespace-nowrap leading-none tracking-[0.025em] ${
            compact
              ? "text-[0.95rem]"
              : "text-[0.95rem] sm:text-[1.0625rem]"
          }`}
        >
          TROPHY HOUSE
        </span>
        {!compact && (
          <span
            aria-hidden="true"
            className="logo-tagline mt-1 whitespace-nowrap text-[0.64rem] leading-none tracking-[0.02em] sm:text-[0.72rem]"
          >
            A Mark of Quality Awards
          </span>
        )}
      </span>
    </span>
  );
}
