"use client";

import React, { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { IconClose } from "@/components/Icons";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = "max-w-2xl",
  children,
}: ModalProps) {
  const [mounted, setMounted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-ink-deep/75 backdrop-blur-md"
      />
      <div
        className={`animate-scale-in relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-xl border border-line-gold/50 bg-surface shadow-lg ${maxWidthClass}`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line-soft px-4 py-3 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <h2 className="truncate font-display text-lg font-semibold text-text">
              {title}
            </h2>
            {subtitle && (
              <p className="nums mt-0.5 text-xs text-subtle">{subtitle}</p>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-line bg-surface-2 text-text transition hover:border-line-gold hover:text-gold-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <IconClose className="h-[18px] w-[18px]" />
          </button>
        </div>
        <div className="overflow-y-auto p-4 sm:p-6">{children}</div>
      </div>
    </div>,
    document.body
  );
}
