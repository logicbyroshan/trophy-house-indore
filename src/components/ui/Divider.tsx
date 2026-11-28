import React from "react";

export type DividerVariant = "default" | "soft" | "gold";

interface DividerProps {
  variant?: DividerVariant;
  orientation?: "horizontal" | "vertical";
  label?: string;
  className?: string;
}

const VARIANT_LINE: Record<DividerVariant, string> = {
  default: "bg-line",
  soft: "bg-line-soft",
  gold: "hairline-gold",
};

export default function Divider({
  variant = "default",
  orientation = "horizontal",
  label,
  className = "",
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={`inline-block w-px self-stretch ${
          variant === "gold" ? "bg-line-gold" : VARIANT_LINE[variant]
        } ${className}`}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        className={`flex items-center gap-3 ${className}`}
      >
        <span
          aria-hidden="true"
          className={`h-px flex-1 ${VARIANT_LINE[variant]}`}
        />
        <span className="eyebrow text-subtle">{label}</span>
        <span
          aria-hidden="true"
          className={`h-px flex-1 ${VARIANT_LINE[variant]}`}
        />
      </div>
    );
  }

  return (
    <hr
      className={`h-px w-full border-0 ${VARIANT_LINE[variant]} ${className}`}
    />
  );
}
