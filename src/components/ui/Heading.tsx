import React from "react";

export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type HeadingVariant =
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6";
export type HeadingAccent = "none" | "gold" | "gold-surface";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  variant?: HeadingVariant;
  accent?: HeadingAccent;
}

const VARIANT_MAP: Record<HeadingVariant, string> = {
  display: "font-display text-display-2xl",
  h1: "font-display text-display-xl",
  h2: "font-display text-display-xl",
  h3: "font-display text-display-lg",
  h4: "font-display text-heading-4",
  h5: "font-body text-heading-5",
  h6: "font-body text-heading-6 uppercase tracking-[0.08em]",
};

const ACCENT_MAP: Record<HeadingAccent, string> = {
  none: "",
  gold: "text-gradient-gold",
  "gold-surface": "text-gradient-gold-surface",
};

export default function Heading({
  as = "h2",
  variant,
  accent = "none",
  className = "",
  children,
  ...rest
}: HeadingProps) {
  const Tag = as;
  const resolvedVariant = variant ?? as;

  return (
    <Tag
      className={`${VARIANT_MAP[resolvedVariant]} ${ACCENT_MAP[accent]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
