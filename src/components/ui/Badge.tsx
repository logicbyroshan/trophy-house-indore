import React from "react";

export type BadgeVariant =
  | "default"
  | "gold"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "premium"
  | "ink"
  | "surface"
  | "subtle"
  | "on-ink";

export type BadgeSize = "xs" | "sm";

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}

const VARIANT_MAP: Record<BadgeVariant, string> = {
  default: "border border-line bg-surface-2/90 text-text",
  gold: "border border-gold/35 bg-surface/92 text-gold-strong shadow-xs backdrop-blur-sm",
  success: "border border-success-border bg-success-bg text-success",
  warning: "border border-warning-border bg-warning-bg text-warning",
  error: "border border-error-border bg-error-bg text-error",
  info: "border border-info-border bg-info-bg text-info",
  premium: "border border-gold/45 bg-ink/90 text-gold-champagne shadow-xs backdrop-blur-sm",
  ink: "border border-ink/20 bg-ink text-on-ink shadow-xs",
  surface: "border border-line bg-surface/92 text-text shadow-xs backdrop-blur-sm",
  subtle: "border border-line-soft bg-surface-2/90 text-subtle",
  "on-ink": "border border-gold/25 bg-white/[0.06] text-gold-champagne",
};

const SIZE_MAP: Record<BadgeSize, string> = {
  xs: "px-2 py-[4px] text-[0.6875rem] font-semibold tracking-[0.03em]",
  sm: "px-2.5 py-[5px] text-xs font-medium tracking-[0.01em]",
};

export default function Badge({
  variant = "default",
  size = "xs",
  dot = false,
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[4px] leading-none whitespace-nowrap ${VARIANT_MAP[variant]} ${SIZE_MAP[size]} ${className}`}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold opacity-90"
        />
      )}
      {children}
    </span>
  );
}
