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
  default: "border border-line bg-surface-2 text-text",
  gold: "border border-line-gold bg-gold-tint text-gold-strong",
  success: "border border-success-border bg-success-bg text-success",
  warning: "border border-warning-border bg-warning-bg text-warning",
  error: "border border-error-border bg-error-bg text-error",
  info: "border border-info-border bg-info-bg text-info",
  premium: "border border-gold/55 bg-ink text-gold-champagne shadow-sm",
  ink: "border border-ink/20 bg-ink text-on-ink shadow-xs",
  surface: "border border-line bg-surface text-text shadow-xs",
  subtle: "border border-line-soft bg-surface-2 text-subtle",
  "on-ink": "border border-on-ink-subtle/25 bg-white/[0.05] text-on-ink-muted",
};

const SIZE_MAP: Record<BadgeSize, string> = {
  xs: "px-2.5 py-[3px] text-[0.625rem] font-semibold uppercase tracking-[0.11em]",
  sm: "px-3 py-1 text-xs font-semibold tracking-[0.02em]",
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
      className={`inline-flex items-center gap-1.5 rounded-[6px] leading-none whitespace-nowrap ${VARIANT_MAP[variant]} ${SIZE_MAP[size]} ${className}`}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-85"
        />
      )}
      {children}
    </span>
  );
}
