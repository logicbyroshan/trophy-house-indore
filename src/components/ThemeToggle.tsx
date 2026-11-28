"use client";

import { useEffect, useState } from "react";
import { IconSun, IconMoon } from "./Icons";
import { IconButton, Tooltip } from "./ui";

export default function ThemeToggle({ onInk = false }: { onInk?: boolean }) {
  const [theme, setTheme] = useState<string>("light");
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    const resolveTheme = () => {
      try {
        const stored = window.localStorage.getItem("th-theme");
        if (stored === "dark" || stored === "light") return stored;
      } catch {}
      return (
        document.documentElement.dataset.theme ??
        (window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light")
      );
    };

    const initial = resolveTheme();
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
    setMounted(true);

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (e: MediaQueryListEvent) => {
      try {
        if (!window.localStorage.getItem("th-theme")) {
          const next = e.matches ? "dark" : "light";
          setTheme(next);
          document.documentElement.dataset.theme = next;
        }
      } catch {}
    };

    const handleThemeSync = (e: Event) => {
      const next = (e as CustomEvent<string>).detail;
      if (next === "dark" || next === "light") {
        setTheme(next);
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "th-theme" && (e.newValue === "dark" || e.newValue === "light")) {
        setTheme(e.newValue);
        document.documentElement.dataset.theme = e.newValue;
      }
    };

    mq.addEventListener?.("change", handleSystemChange);
    window.addEventListener("th-theme-change", handleThemeSync);
    window.addEventListener("storage", handleStorage);
    return () => {
      mq.removeEventListener?.("change", handleSystemChange);
      window.removeEventListener("th-theme-change", handleThemeSync);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("th-theme", next);
    } catch {}
    window.dispatchEvent(new CustomEvent("th-theme-change", { detail: next }));
  };

  const label =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <Tooltip content={label} position="bottom">
      <IconButton
        label={label}
        onClick={toggle}
        tone={onInk ? "on-ink" : "surface"}
      >
        <span
          className={`transition-opacity duration-200 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          {theme === "dark" ? (
            <IconSun className="h-[18px] w-[18px] text-gold-bright" />
          ) : (
            <IconMoon className="h-[18px] w-[18px]" />
          )}
        </span>
      </IconButton>
    </Tooltip>
  );
}
