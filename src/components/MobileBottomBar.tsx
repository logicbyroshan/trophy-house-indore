"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { IconSearch, IconPhone, IconWhatsApp } from "./Icons";

export default function MobileBottomBar() {
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 150 && currentY > lastY + 10) {
        setHidden(true);
      } else if (currentY < lastY - 10 || currentY < 100) {
        setHidden(false);
      }
      setLastY(currentY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY]);

  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl transition-transform duration-300 ease-ease md:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-center gap-2">
        <Link
          href="/search/"
          aria-label="Search the catalogue"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-text active:bg-surface-2"
        >
          <IconSearch className="h-[20px] w-[20px]" />
        </Link>
        <a
          href={`tel:${cleanPhone}`}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold text-text active:bg-surface-2"
        >
          <IconPhone className="h-[18px] w-[18px] text-gold-strong" />
          Call
        </a>
        <a
          href={whatsappLink("Hi Trophy House, I'd like to enquire about your trophies.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 flex-[1.6] items-center justify-center gap-2 rounded-full bg-whatsapp text-sm font-semibold text-white shadow-md active:scale-[0.99]"
        >
          <IconWhatsApp className="h-[18px] w-[18px]" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
