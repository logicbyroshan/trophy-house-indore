import React from "react";
import Link from "next/link";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "gold"
  | "destructive"
  | "whatsapp"
  | "tertiary"
  | "on-ink-outline";

export type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
    external?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-on-ink font-semibold shadow-sm hover:bg-ink-2 active:scale-[0.985]",
  secondary:
    "border border-line bg-surface text-text font-semibold shadow-sm hover:border-line-gold hover:bg-surface-2 active:scale-[0.985]",
  outline:
    "border border-line-gold bg-transparent text-gold-strong font-semibold hover:bg-gold-tint hover:border-gold active:scale-[0.985]",
  ghost:
    "text-muted font-medium hover:bg-surface-2 hover:text-text active:scale-[0.985]",
  gold:
    "bg-gold-foil text-ink-deep font-semibold border border-gold-champagne/40 hover:brightness-[1.03] active:scale-[0.985]",
  destructive:
    "bg-error-solid text-white font-semibold shadow-sm hover:bg-error-hover active:scale-[0.985]",
  whatsapp:
    "bg-whatsapp text-white font-semibold shadow-sm hover:bg-whatsapp-hover active:scale-[0.985]",
  tertiary:
    "border border-line-gold bg-gold-tint text-gold-strong font-semibold hover:border-gold active:scale-[0.985]",
  "on-ink-outline":
    "border border-on-ink-subtle/35 bg-white/[0.03] text-on-ink font-semibold hover:border-gold-bright/70 hover:bg-white/[0.08] active:scale-[0.985]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[36px] px-3.5 py-2 text-xs gap-1.5",
  md: "min-h-[44px] px-4 py-2.5 text-sm gap-2 sm:px-5",
  lg: "min-h-[52px] px-5 py-3 text-[0.95rem] gap-2.5 sm:px-7",
};

const BASE_CLASSES =
  "group relative inline-flex items-center justify-center overflow-hidden rounded-sm text-center leading-snug transition duration-300 ease-ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50";

function Spinner() {
  return (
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
  );
}

export default function Button(props: ButtonProps) {
  const {
    variant = "secondary",
    size = "md",
    fullWidth = false,
    loading = false,
    iconLeft,
    iconRight,
    className = "",
    children,
    ...rest
  } = props;

  const classes = [
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? "w-full max-w-full" : "whitespace-nowrap",
    loading ? "pointer-events-none opacity-80" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {variant === "gold" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-ease group-hover:translate-x-full"
        />
      )}
      {loading ? (
        <Spinner />
      ) : (
        iconLeft && <span className="shrink-0">{iconLeft}</span>
      )}
      <span className="relative">{children}</span>
      {!loading && iconRight && <span className="shrink-0">{iconRight}</span>}
    </>
  );

  if ("href" in props && props.href) {
    const { href, external, ...anchorRest } = rest as Omit<
      ButtonAsLink,
      keyof BaseButtonProps
    >;
    const isExternal =
      external ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:") ||
      href.startsWith("#");

    if (isExternal) {
      const isWebExternal = href.startsWith("http");
      return (
        <a
          href={href}
          className={classes}
          aria-busy={loading || undefined}
          target={isWebExternal ? "_blank" : anchorRest.target}
          rel={isWebExternal ? "noopener noreferrer" : anchorRest.rel}
          {...anchorRest}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
        aria-busy={loading || undefined}
        {...anchorRest}
      >
        {content}
      </Link>
    );
  }

  const buttonRest = rest as Omit<ButtonAsButton, keyof BaseButtonProps>;
  return (
    <button
      type={buttonRest.type ?? "button"}
      disabled={buttonRest.disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
      {...buttonRest}
    >
      {content}
    </button>
  );
}
