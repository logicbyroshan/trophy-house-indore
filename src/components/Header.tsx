"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { CATEGORIES } from "@/data/categories";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import ThemeToggle from "./ThemeToggle";
import {
  IconSearch,
  IconPhone,
  IconWhatsApp,
  IconMenu,
  IconClose,
} from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close drawer when path changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Handle scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle escape key and body scroll lock
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileMenuOpen(false);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");

  return (
    <header
      className={`sticky top-0 z-50 transition-[box-shadow,background-color,border-color] duration-300 ${
        scrolled
          ? "border-b border-line bg-bg/90 shadow-sm backdrop-blur-xl"
          : "border-b border-transparent bg-bg"
      }`}
    >
      {/* Top Utility Bar (Desktop) */}
      <div className="hidden border-b border-line-soft lg:block">
        <div className="mx-auto flex max-w-shell items-center justify-between px-6 py-2 text-xs text-subtle">
          <p className="tracking-wide">
            Manufacturer & supplier of trophies, medals & mementoes — three showrooms in Indore
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="transition hover:text-gold-strong"
            >
              {siteConfig.email}
            </a>
            <span aria-hidden="true" className="h-3 w-px bg-line" />
            <a
              href={`tel:${cleanPhone}`}
              className="transition hover:text-gold-strong"
            >
              {siteConfig.phones[0]}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-shell items-center gap-3 px-4 py-3 md:px-6">
        <Link
          href="/"
          aria-label="TROPHY HOUSE — Quality Awards Home"
          className="mr-auto shrink-0"
        >
          <span className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt=""
              width={200}
              height={200}
              loading="eager"
              decoding="async"
              aria-hidden="true"
              className="h-11 w-11 shrink-0 object-contain"
            />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="logo-name whitespace-nowrap text-[1.05rem] leading-none tracking-[0.02em]">
                TROPHY HOUSE
              </span>
              <span className="logo-tagline mt-1 whitespace-nowrap text-[0.7rem] leading-none tracking-[0.02em]">
                A Mark of Quality Awards
              </span>
            </span>
          </span>
        </Link>

        {/* Search Trigger */}
        <Link
          href="/search/"
          aria-label="Search the catalogue"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition hover:border-line-gold hover:text-text lg:h-10 lg:w-auto lg:gap-2 lg:px-4"
        >
          <IconSearch className="h-[18px] w-[18px]" />
          <span className="hidden text-sm lg:inline">
            Search 526 designs
          </span>
        </Link>

        {/* Theme Toggle (Desktop) */}
        <div className="hidden lg:block">
          <ThemeToggle />
        </div>

        {/* Phone Button */}
        <a
          href={`tel:${cleanPhone}`}
          className="hidden h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-text transition hover:border-line-gold hover:bg-surface-2 md:inline-flex lg:hidden xl:inline-flex"
        >
          <IconPhone className="h-4 w-4 text-gold-strong" />
          {siteConfig.phones[0]}
        </a>

        {/* WhatsApp Enquire Button */}
        <a
          href={whatsappLink("Hi Trophy House, I'd like to enquire about your trophies.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden h-10 items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white shadow-sm transition hover:brightness-95 active:scale-[0.98] md:inline-flex"
        >
          <IconWhatsApp className="h-4 w-4" />
          Enquire
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileMenuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-text transition hover:border-line-gold lg:hidden"
        >
          <IconMenu className="h-[20px] w-[20px]" />
        </button>
      </div>

      {/* Desktop Category Navigation */}
      <nav
        aria-label="Product categories"
        className="hidden border-t border-line-soft lg:block"
      >
        <div className="mx-auto flex max-w-shell items-center gap-8 px-6">
          {CATEGORIES.map((cat) => {
            const isActive = pathname === `/${cat.slug}/` || pathname === `/${cat.slug}`;
            return (
              <Link
                key={cat.slug}
                href={`/${cat.slug}/`}
                aria-current={isActive ? "page" : undefined}
                className={`group relative py-3 text-sm font-medium tracking-wide transition ${
                  isActive ? "text-gold-strong" : "text-muted hover:text-text"
                }`}
              >
                {cat.title}
                <span
                  className={`absolute inset-x-0 -bottom-px h-0.5 origin-left rounded-full bg-gold-strong transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
          <Link
            href="/bulk-corporate-orders/"
            className="ml-auto py-3 text-sm font-semibold text-gold-strong transition hover:text-text"
          >
            Bulk & Corporate Orders →
          </Link>
        </div>
      </nav>

      {/* Mobile Horizontal Category Rail */}
      <nav
        aria-label="Product categories"
        className="border-t border-line-soft lg:hidden"
      >
        <div className="rail flex gap-2 overflow-x-auto px-4 py-2.5">
          {CATEGORIES.map((cat) => {
            const isActive = pathname === `/${cat.slug}/` || pathname === `/${cat.slug}`;
            return (
              <Link
                key={cat.slug}
                href={`/${cat.slug}/`}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "border-transparent bg-ink text-on-ink"
                    : "border-line bg-surface text-muted"
                }`}
              >
                {cat.title}
              </Link>
            );
          })}
          <Link
            href="/bulk-corporate-orders/"
            className="whitespace-nowrap rounded-full border border-line-gold bg-gold-tint px-3.5 py-1.5 text-xs font-semibold text-gold-strong"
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
            {/* Backdrop */}
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
              className="animate-fade-in absolute inset-0 bg-ink-deep/60 backdrop-blur-sm"
            />

            {/* Off-canvas panel */}
            <div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="animate-slide-in-right absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-bg shadow-lg"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2"
                >
                  <Image
                    src="/logo.png"
                    alt=""
                    width={40}
                    height={40}
                    className="h-8 w-8 object-contain"
                  />
                  <span className="logo-name text-sm font-bold tracking-tight">
                    TROPHY HOUSE
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-text"
                >
                  <IconClose className="h-5 w-5" />
                </button>
              </div>

              {/* Search shortcut */}
              <div className="px-5 py-5">
                <Link
                  href="/search/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex h-12 items-center gap-3 rounded-lg border border-line bg-surface px-4 text-sm text-subtle"
                >
                  <IconSearch className="h-[18px] w-[18px]" />
                  Search trophies, medals, badges…
                </Link>
              </div>

              {/* Category links */}
              <p className="eyebrow px-5 text-subtle">Categories</p>
              <ul className="mt-3 px-3">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/${cat.slug}/`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-baseline justify-between rounded-lg px-2 py-3 transition active:bg-surface-2"
                    >
                      <span className="font-display text-lg text-text">
                        {cat.title}
                      </span>
                      <span className="nums text-xs text-subtle">
                        {cat.count}
                      </span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/bulk-corporate-orders/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-baseline justify-between rounded-lg px-2 py-3 transition active:bg-surface-2"
                  >
                    <span className="font-display text-lg text-gold-strong">
                      Bulk & Corporate
                    </span>
                  </Link>
                </li>
              </ul>

              {/* Bottom drawer footer */}
              <div className="mt-auto space-y-3 border-t border-line px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-subtle">Appearance</span>
                  <ThemeToggle />
                </div>
                <a
                  href={whatsappLink("Hi Trophy House, I'd like to enquire about your trophies.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp text-sm font-semibold text-white"
                >
                  <IconWhatsApp className="h-[18px] w-[18px]" />
                  Enquire on WhatsApp
                </a>
                <a
                  href={`tel:${cleanPhone}`}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold text-text"
                >
                  <IconPhone className="h-[18px] w-[18px] text-gold-strong" />
                  Call {siteConfig.phones[0]}
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
