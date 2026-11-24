import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        shell: "78rem",
      },
      colors: {
        bg: "var(--c-bg)",
        "bg-alt": "var(--c-bg-alt)",
        surface: "var(--c-surface)",
        "surface-2": "var(--c-surface-2)",
        plinth: "var(--c-plinth)",
        line: "var(--c-line)",
        "line-soft": "var(--c-line-soft)",
        "line-gold": "var(--c-line-gold)",
        text: "var(--c-text)",
        muted: "var(--c-text-muted)",
        subtle: "var(--c-text-subtle)",
        ink: "var(--c-ink)",
        "ink-2": "var(--c-ink-2)",
        "ink-deep": "var(--c-ink-deep)",
        "on-ink": "var(--c-on-ink)",
        "on-ink-muted": "var(--c-on-ink-muted)",
        "on-ink-subtle": "var(--c-on-ink-subtle)",
        "brand-red": "var(--c-brand-red)",
        gold: "var(--c-gold)",
        "gold-strong": "var(--c-gold-strong)",
        "gold-bright": "var(--c-gold-bright)",
        "gold-tint": "var(--c-gold-tint)",
        whatsapp: "var(--c-whatsapp)",
        "whatsapp-ink": "var(--c-whatsapp-ink)",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Fraunces", "serif"],
        body: ["var(--font-manrope)", "Manrope", "sans-serif"],
        brand: ['"Shree Lipi 0332"', "Georgia", "serif"],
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
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        sheen: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out forwards",
        "slide-in-right": "slide-in-right 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        rise: "rise 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        sheen: "sheen 1.5s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
