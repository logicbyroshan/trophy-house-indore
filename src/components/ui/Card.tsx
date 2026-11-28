import React from "react";

export type CardVariant = "default" | "interactive" | "subtle" | "ink" | "gold";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: "none" | "sm" | "md" | "lg";
}

const VARIANT_MAP: Record<CardVariant, string> = {
  default: "border border-line bg-surface shadow-sm",
  interactive:
    "card-lift border border-line bg-surface shadow-sm hover:border-line-gold",
  subtle: "border border-line-soft bg-surface-2",
  ink: "ink-band border border-gold/25 text-on-ink shadow-lg",
  gold: "border border-line-gold bg-gradient-to-b from-gold-tint/60 to-surface shadow-sm",
};

const PADDING_MAP = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8 md:p-10",
};

export default function Card({
  variant = "default",
  padding = "md",
  className = "",
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={`rounded-lg ${VARIANT_MAP[variant]} ${PADDING_MAP[padding]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`border-b border-line-soft px-5 py-4 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={`p-5 sm:p-6 ${className}`}>{children}</div>;
}

export function CardFooter({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`border-t border-line-soft bg-surface-2/50 px-5 py-3.5 sm:px-6 ${className}`}
    >
      {children}
    </div>
  );
}
