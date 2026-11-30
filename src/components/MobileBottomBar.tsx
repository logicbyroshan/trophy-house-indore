"use client";

import React, { useState, useEffect, useRef } from "react";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { IconPhone, IconWhatsApp } from "./Icons";

export default function MobileBottomBar() {
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const currentY = window.scrollY;
        if (currentY > 180 && currentY > lastYRef.current + 12) {
          setHidden(true);
        } else if (currentY < lastYRef.current - 12 || currentY < 100) {
          setHidden(false);
        }
        lastYRef.current = currentY;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const cleanPhone = siteConfig.phones[0].replace(/\s/g, "");

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 shadow-lg backdrop-blur-xl transition-transform duration-300 ease-ease md:hidden [@media(max-height:480px)]:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-center gap-2">
        <a
          href={`tel:${cleanPhone}`}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-sm border border-line bg-surface text-sm font-semibold text-text shadow-sm active:bg-surface-2"
        >
          <IconPhone className="h-[18px] w-[18px] text-gold-strong" />
          Call
        </a>
        <a
          href={whatsappLink(
            "Hi Trophy House, I'd like to enquire about your trophies."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 flex-[1.4] items-center justify-center gap-2 rounded-sm bg-whatsapp text-sm font-semibold text-white shadow-md active:scale-[0.985]"
        >
          <IconWhatsApp className="h-[18px] w-[18px]" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
