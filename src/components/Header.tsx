"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { CATEGORIES } from "@/data/categories";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import BrandLogo from "./BrandLogo";
import ThemeToggle from "./ThemeToggle";
import { Button, IconButton } from "./ui";
import {
  IconPhone,
  IconWhatsApp,
  IconMenu,
  IconClose,
  IconArrowRight,
} from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    let rafId = 0;
    let lastH = -1;
    const syncHeight = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const h = Math.round(el.getBoundingClientRect().height);
        if (h !== lastH) {
          lastH = h;
          document.documentElement.style.setProperty("--header-h", `${h}px`);
        }
      });
    };
    syncHeight();
    if (typeof ResizeObserver === "undefined") {
      return () => cancelAnimationFrame(rafId);
    }
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");
  const isBulkActive =
    pathname === "/bulk-corporate-orders/" ||
    pathname === "/bulk-corporate-orders";

  return (
    <>
      {/* Top Architectural Utility Bar (Scrolls away above sticky navbar) */}
      <div className="hidden border-b border-line-soft bg-bg-alt/60 lg:block">
        <div className="mx-auto flex max-w-shell items-center justify-between px-6 py-2 text-xs text-subtle lg:px-8">
          <p className="flex items-center gap-2 tracking-wide">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-gold"
            />
            Manufacturer &amp; supplier of trophies, medals &amp; mementoes — three showrooms in Indore
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-sm transition hover:text-gold-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {siteConfig.email}
            </a>
            <span aria-hidden="true" className="h-3 w-px bg-line" />
            <a
              href={`tel:${cleanPhone}`}
              className="nums rounded-sm font-medium transition hover:text-gold-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {siteConfig.phones[0]}
            </a>
          </div>
        </div>
      </div>

      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition-[box-shadow,background-color,border-color] duration-300 [@media(max-height:480px)]:static ${
          scrolled
            ? "border-b border-line bg-bg/92 shadow-sm backdrop-blur-xl"
            : "border-b border-line-soft/70 bg-bg"
        }`}
      >
        {/* Main Navigation Row */}
        <div className="mx-auto flex max-w-shell items-center gap-2 px-3.5 py-3 sm:gap-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="TROPHY HOUSE — Home"
            className="mr-auto shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <BrandLogo />
          </Link>

          {/* Theme Toggle */}
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>

        {/* Phone Action (shown below lg where top utility bar is hidden, avoiding duplicate phone number on desktop) */}
        <Button
          href={`tel:${cleanPhone}`}
          variant="secondary"
          size="md"
          iconLeft={<IconPhone className="h-4 w-4 text-gold-strong" />}
          className="nums hidden h-10 px-4 md:inline-flex lg:hidden"
        >
          {siteConfig.phones[0]}
        </Button>

        {/* Primary WhatsApp Enquire CTA (subtly highlighted) */}
        <Button
          href={whatsappLink(
            "Hi Trophy House, I'd like to enquire about your trophies."
          )}
          variant="whatsapp"
          size="md"
          iconLeft={<IconWhatsApp className="h-4 w-4" />}
          className="hidden h-10 px-5 border-whatsapp-bright/40 ring-2 ring-whatsapp/25 shadow-[0_2px_14px_-2px_rgba(27,135,70,0.5)] hover:brightness-105 hover:shadow-[0_4px_18px_-2px_rgba(27,135,70,0.65)] md:inline-flex"
        >
          WhatsApp
        </Button>

        {/* Mobile Menu Trigger */}
        <IconButton
          label="Open menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden"
        >
          <IconMenu className="h-5 w-5 text-text" />
        </IconButton>
      </div>

      {/* Desktop Category Bar */}
      <nav
        aria-label="Product categories"
        className="hidden border-t border-line-soft lg:block"
      >
        <div className="mx-auto flex max-w-shell items-center gap-7 px-6 lg:px-8">
          {CATEGORIES.map((cat) => {
            const isActive =
              pathname === `/${cat.slug}/` ||
              pathname === `/${cat.slug}` ||
              pathname.startsWith(`/${cat.slug}/`);
            return (
              <Link
                key={cat.slug}
                href={`/${cat.slug}/`}
                aria-current={isActive ? "page" : undefined}
                className={`group relative py-3 text-sm font-medium tracking-[0.01em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  isActive
                    ? "font-semibold text-gold-strong"
                    : "text-muted hover:text-text"
                }`}
              >
                {cat.title}
                <span
                  aria-hidden="true"
                  className={`bg-gold-foil absolute inset-x-0 -bottom-px h-[2px] origin-left rounded-full transition-transform duration-300 ease-ease ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}

          <Link
            href="/bulk-corporate-orders/"
            aria-current={isBulkActive ? "page" : undefined}
            className={`group ml-auto inline-flex items-center gap-1.5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              isBulkActive
                ? "text-text"
                : "text-gold-strong hover:text-text"
            }`}
          >
            <span>Bulk &amp; Corporate Orders</span>
            <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </nav>

      {/* Mobile Horizontal Category Rail */}
      <nav
        aria-label="Product categories"
        className="border-t border-line-soft lg:hidden"
      >
        <div className="rail flex items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6">
          {CATEGORIES.map((cat) => {
            const isActive =
              pathname === `/${cat.slug}/` ||
              pathname === `/${cat.slug}` ||
              pathname.startsWith(`/${cat.slug}/`);
            return (
              <Link
                key={cat.slug}
                href={`/${cat.slug}/`}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-[36px] items-center whitespace-nowrap rounded-sm border px-3.5 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  isActive
                    ? "border-gold/50 bg-ink text-on-ink shadow-sm"
                    : "border-line bg-surface text-muted hover:border-line-gold hover:text-text"
                }`}
              >
                {cat.title}
              </Link>
            );
          })}
          <Link
            href="/bulk-corporate-orders/"
            aria-current={isBulkActive ? "page" : undefined}
            className={`inline-flex min-h-[36px] items-center whitespace-nowrap rounded-sm border px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              isBulkActive
                ? "border-gold bg-ink text-gold-bright"
                : "border-line-gold bg-gold-tint text-gold-strong"
            }`}
          >
            Bulk Orders
          </Link>
        </div>
      </nav>

      {/* Mobile Slide-Over Portal Drawer */}
      {mounted &&
        mobileMenuOpen &&
        createPortal(
          <div className="fixed inset-0 z-[60] lg:hidden">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
              className="animate-fade-in absolute inset-0 bg-ink-deep/65 backdrop-blur-sm"
            />

            <div
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="animate-slide-in-right absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto border-l border-line-gold/35 bg-bg shadow-lg"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="TROPHY HOUSE — Home"
                >
                  <BrandLogo compact />
                </Link>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line bg-surface text-text transition hover:border-line-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <IconClose className="h-5 w-5" />
                </button>
              </div>

              {/* Categories */}
              <p className="eyebrow mt-5 px-5 text-subtle">Catalogue</p>
              <ul className="mt-3 space-y-0.5 px-3">
                {CATEGORIES.map((cat) => {
                  const isActive = pathname.startsWith(`/${cat.slug}`);
                  return (
                    <li key={cat.slug}>
                      <Link
                        href={`/${cat.slug}/`}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-baseline justify-between rounded-md px-3 py-3 transition ${
                          isActive
                            ? "bg-gold-tint text-gold-strong"
                            : "text-text hover:bg-surface-2"
                        }`}
                      >
                        <span className="font-display text-lg font-semibold">
                          {cat.title}
                        </span>
                        <span className="nums text-xs text-subtle">
                          {cat.count}
                        </span>
                      </Link>
                    </li>
                  );
                })}
                <li className="pt-1">
                  <Link
                    href="/bulk-corporate-orders/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-md border border-line-gold/70 bg-gold-tint/70 px-3 py-3 transition hover:border-gold"
                  >
                    <span className="font-display text-lg font-semibold text-gold-strong">
                      Bulk &amp; Corporate Orders
                    </span>
                    <IconArrowRight className="h-4 w-4 text-gold-strong" />
                  </Link>
                </li>
              </ul>

              {/* Drawer Footer */}
              <div className="mt-auto space-y-3 border-t border-line px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
                <div className="flex items-center justify-between rounded-md border border-line-soft bg-surface px-3.5 py-2.5">
                  <span className="text-xs font-medium text-muted">
                    Appearance
                  </span>
                  <ThemeToggle />
                </div>
                <Button
                  href={whatsappLink(
                    "Hi Trophy House, I'd like to enquire about your trophies."
                  )}
                  variant="whatsapp"
                  size="lg"
                  fullWidth
                  iconLeft={<IconWhatsApp className="h-[18px] w-[18px]" />}
                >
                  Enquire on WhatsApp
                </Button>
                <Button
                  href={`tel:${cleanPhone}`}
                  variant="secondary"
                  size="md"
                  fullWidth
                  iconLeft={<IconPhone className="h-4 w-4 text-gold-strong" />}
                  className="nums"
                >
                  Call {siteConfig.phones[0]}
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
      </header>
    </>
  );
}
