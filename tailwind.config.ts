import type { Config } from "tailwindcss";

const token = (cssVar: string) =>
  `color-mix(in srgb, var(${cssVar}) calc(<alpha-value> * 100%), transparent)`;

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        "container-sm": "var(--container-sm)",
        "container-md": "var(--container-md)",
        "container-lg": "var(--container-lg)",
        shell: "var(--container-shell)",
      },
      fontSize: {
        "display-2xl": [
          "var(--text-2xl)",
          { lineHeight: "1.08", letterSpacing: "-0.015em", fontWeight: "600" },
        ],
        "display-xl": [
          "var(--text-xl)",
          { lineHeight: "1.14", letterSpacing: "-0.012em", fontWeight: "600" },
        ],
        "display-lg": [
          "var(--text-lg)",
          { lineHeight: "1.24", letterSpacing: "-0.008em", fontWeight: "600" },
        ],
        "heading-4": [
          "var(--text-h4)",
          { lineHeight: "1.3", letterSpacing: "-0.005em", fontWeight: "600" },
        ],
        "heading-5": [
          "var(--text-h5)",
          { lineHeight: "1.35", letterSpacing: "-0.005em", fontWeight: "600" },
        ],
        "heading-6": [
          "var(--text-h6)",
          { lineHeight: "1.4", letterSpacing: "0.02em", fontWeight: "600" },
        ],
        "body-lg": ["var(--text-base)", { lineHeight: "1.65" }],
        body: ["var(--text-sm)", { lineHeight: "1.6" }],
        caption: ["var(--text-xs)", { lineHeight: "1.45" }],
        price: [
          "var(--text-price)",
          { lineHeight: "1.2", fontWeight: "600" },
        ],
        promo: [
          "var(--text-promo)",
          { lineHeight: "1.15", letterSpacing: "-0.015em", fontWeight: "600" },
        ],
      },
      opacity: {
        12: "0.12",
        22: "0.22",
        92: "0.92",
        94: "0.94",
      },
      colors: {
        bg: token("--c-bg"),
        "bg-alt": token("--c-bg-alt"),
        surface: token("--c-surface"),
        "surface-2": token("--c-surface-2"),
        plinth: token("--c-plinth"),
        line: token("--c-line"),
        "line-soft": token("--c-line-soft"),
        "line-gold": token("--c-line-gold"),
        text: token("--c-text"),
        muted: token("--c-text-muted"),
        subtle: token("--c-text-subtle"),
        hover: token("--c-hover"),
        active: token("--c-active"),
        "disabled-bg": token("--c-disabled-bg"),
        "disabled-text": token("--c-disabled-text"),
        ink: token("--c-ink"),
        "ink-2": token("--c-ink-2"),
        "ink-deep": token("--c-ink-deep"),
        "on-ink": token("--c-on-ink"),
        "on-ink-muted": token("--c-on-ink-muted"),
        "on-ink-subtle": token("--c-on-ink-subtle"),
        "brand-red": token("--c-brand-red"),
        gold: token("--c-gold"),
        "gold-antique": token("--c-gold-antique"),
        "gold-strong": token("--c-gold-strong"),
        "gold-bright": token("--c-gold-bright"),
        "gold-champagne": token("--c-gold-champagne"),
        "gold-shadow": token("--c-gold-shadow"),
        "gold-tint": token("--c-gold-tint"),
        success: token("--c-success"),
        "success-bg": token("--c-success-bg"),
        "success-border": token("--c-success-border"),
        warning: token("--c-warning"),
        "warning-bg": token("--c-warning-bg"),
        "warning-border": token("--c-warning-border"),
        error: token("--c-error"),
        "error-solid": token("--c-error-solid"),
        "error-hover": token("--c-error-hover"),
        "error-bg": token("--c-error-bg"),
        "error-border": token("--c-error-border"),
        info: token("--c-info"),
        "info-bg": token("--c-info-bg"),
        "info-border": token("--c-info-border"),
        whatsapp: token("--c-whatsapp"),
        "whatsapp-hover": token("--c-whatsapp-hover"),
        "whatsapp-bright": token("--c-whatsapp-bright"),
        "whatsapp-ink": token("--c-whatsapp-ink"),
      },
      borderRadius: {
        sm: "var(--r-sm)",
        md: "var(--r-md)",
        lg: "var(--r-lg)",
        xl: "var(--r-xl)",
        "2xl": "var(--r-xl)",
      },
      boxShadow: {
        xs: "var(--shadow-xs)",
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        gold: "var(--shadow-gold)",
      },
      zIndex: {
        sticky: "var(--z-sticky)",
        "bottom-bar": "var(--z-bottom-bar)",
        header: "var(--z-header)",
        dropdown: "var(--z-dropdown)",
        drawer: "var(--z-drawer)",
        modal: "var(--z-modal)",
        tooltip: "var(--z-tooltip)",
        toast: "var(--z-toast)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Playfair Display", "Georgia", "serif"],
        body: ["var(--font-body)", "Plus Jakarta Sans", "-apple-system", "sans-serif"],
        brand: ["var(--font-display)", "Georgia", "serif"],
      },
      transitionTimingFunction: {
        ease: "cubic-bezier(.22, 1, .36, 1)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96) translateY(6px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.22s ease-out forwards",
        "slide-in-right":
          "slide-in-right 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "scale-in": "scale-in 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        rise: "rise 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        shimmer: "shimmer 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
