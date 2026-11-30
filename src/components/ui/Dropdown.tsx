"use client";

import React, { useState, useRef, useEffect, useId } from "react";
import { IconChevronDown } from "@/components/Icons";

export interface DropdownItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  dividerBefore?: boolean;
  onSelect: () => void;
}

interface DropdownProps {
  label: string;
  items: DropdownItem[];
  align?: "left" | "right";
  className?: string;
}

export default function Dropdown({
  label,
  items,
  align = "left",
  className = "",
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex h-10 items-center gap-2 rounded-[6px] border bg-surface px-3.5 text-sm font-medium text-text shadow-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
          open
            ? "border-gold ring-2 ring-gold/20"
            : "border-line hover:border-line-gold hover:bg-surface-2/60"
        }`}
      >
        <span>{label}</span>
        <IconChevronDown
          className={`h-4 w-4 text-subtle transition-transform duration-200 ${
            open ? "rotate-180 text-gold-strong" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          className={`animate-scale-in absolute z-[55] mt-1.5 min-w-[13rem] overflow-hidden rounded-md border border-line-gold/45 bg-surface/95 p-1.5 shadow-lg backdrop-blur-xl ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {items.map((item) => (
            <React.Fragment key={item.id}>
              {item.dividerBefore && (
                <div
                  role="separator"
                  className="my-1 h-px bg-line-soft"
                />
              )}
              <button
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect();
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold disabled:pointer-events-none disabled:opacity-45 ${
                  item.destructive
                    ? "text-error hover:bg-error-bg"
                    : "text-text hover:bg-surface-2 hover:text-gold-strong"
                }`}
              >
                {item.icon && (
                  <span className="shrink-0 opacity-80">{item.icon}</span>
                )}
                <span>{item.label}</span>
              </button>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
