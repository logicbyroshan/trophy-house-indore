import React from "react";
import Container, { ContainerSize } from "./Container";

export type SectionTone = "default" | "alt" | "ink";
export type SectionSpacing = "compact" | "default" | "spacious";

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  spacing?: SectionSpacing;
  containerSize?: ContainerSize;
  goldHairline?: boolean;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}

const TONE_MAP: Record<SectionTone, string> = {
  default: "bg-bg text-text",
  alt: "border-y border-line bg-bg-alt text-text",
  ink: "ink-band relative overflow-hidden text-on-ink",
};

const SPACING_MAP: Record<SectionSpacing, string> = {
  compact: "py-8 md:py-10",
  default: "py-14 md:py-20 lg:py-24",
  spacious: "py-16 md:py-24 lg:py-28",
};

export function Section({
  id,
  tone = "default",
  spacing = "default",
  containerSize = "shell",
  goldHairline = false,
  className = "",
  containerClassName = "",
  children,
}: SectionProps) {
  return (
    <section id={id} className={`${TONE_MAP[tone]} ${className}`}>
      {(goldHairline || tone === "ink") && (
        <div
          aria-hidden="true"
          className="hairline-gold pointer-events-none absolute inset-x-0 top-0 h-px"
        />
      )}
      <Container
        size={containerSize}
        className={`${SPACING_MAP[spacing]} ${containerClassName}`}
      >
        {children}
      </Container>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
  onInk?: boolean;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  onInk = false,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-4 ${
        isCenter ? "justify-center text-center" : ""
      } ${className}`}
    >
      <div className={isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        <p
          className={`eyebrow flex items-center gap-3 ${
            isCenter ? "justify-center" : ""
          } ${onInk ? "text-gold-bright" : "text-gold-strong"}`}
        >
          <span
            aria-hidden="true"
            className={`h-px w-8 ${
              onInk
                ? "bg-gradient-to-r from-transparent via-gold-bright to-gold"
                : "bg-gradient-to-r from-gold to-gold-strong/40"
            }`}
          />
          {eyebrow}
          {isCenter && (
            <span
              aria-hidden="true"
              className={`h-px w-8 ${
                onInk
                  ? "bg-gradient-to-l from-transparent via-gold-bright to-gold"
                  : "bg-gradient-to-l from-gold to-gold-strong/40"
              }`}
            />
          )}
        </p>
        <h2
          className={`mt-3 font-display text-display-xl ${
            onInk ? "text-on-ink" : "text-text"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 max-w-[60ch] text-body-lg ${
              isCenter ? "mx-auto" : ""
            } ${onInk ? "text-on-ink-muted" : "text-muted"}`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
