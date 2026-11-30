import React from "react";

export type IconButtonSize = "sm" | "md" | "lg";
export type IconButtonTone =
  | "surface"
  | "outline"
  | "ghost"
  | "gold"
  | "on-ink"
  | "destructive";

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: IconButtonSize;
  tone?: IconButtonTone;
  loading?: boolean;
}

const SIZE_MAP: Record<IconButtonSize, string> = {
  sm: "h-9 w-9",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

const TONE_MAP: Record<IconButtonTone, string> = {
  surface:
    "border border-line bg-surface text-muted shadow-xs hover:border-line-gold hover:bg-surface-2 hover:text-text",
  outline:
    "border border-line-gold bg-transparent text-gold-strong hover:bg-gold-tint hover:border-gold",
  ghost:
    "border border-transparent text-muted hover:bg-surface-2 hover:text-text",
  gold:
    "bg-gold-foil border border-gold-champagne/40 text-ink-deep hover:brightness-[1.03]",
  "on-ink":
    "border border-on-ink-subtle/35 bg-white/[0.04] text-on-ink hover:border-gold-bright/70 hover:bg-white/[0.1]",
  destructive:
    "border border-error-border bg-error-bg text-error hover:bg-error hover:text-white",
};

export default function IconButton({
  label,
  size = "md",
  tone = "surface",
  loading = false,
  className = "",
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={rest.type ?? "button"}
      aria-label={label}
      title={rest.title ?? label}
      disabled={rest.disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex shrink-0 items-center justify-center rounded-[6px] transition duration-200 ease-ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:scale-95 disabled:pointer-events-none disabled:opacity-50 ${SIZE_MAP[size]} ${TONE_MAP[tone]} ${className}`}
      {...rest}
    >
      {loading ? (
        <svg
          aria-hidden="true"
          className="h-4 w-4 animate-spin"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            className="opacity-90"
            fill="currentColor"
            d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4Z"
          />
        </svg>
      ) : (
        children
      )}
    </button>
  );
}
