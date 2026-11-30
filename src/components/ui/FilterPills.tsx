"use client";

import React from "react";

export interface FilterPillItem {
  id: string;
  label: string;
  count?: number;
}

interface FilterPillsProps {
  items: FilterPillItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel: string;
  size?: "sm" | "md";
  className?: string;
}

export default function FilterPills({
  items,
  activeId,
  onSelect,
  ariaLabel,
  size = "md",
  className = "",
}: FilterPillsProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`rail flex items-center gap-1.5 overflow-x-auto pb-1 ${className}`}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-pressed={active}
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[6px] border font-medium transition duration-200 ease-ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
              size === "sm" ? "h-9 px-3 text-xs" : "h-10 px-3.5 text-sm"
            } ${
              active
                ? "border-gold/50 bg-ink text-on-ink shadow-xs"
                : "border-line bg-surface text-muted hover:border-line-gold hover:bg-surface-2 hover:text-text"
            }`}
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                className={`nums rounded-[4px] px-1.5 py-[2px] text-[0.7rem] font-semibold leading-none ${
                  active
                    ? "bg-white/15 text-gold-bright"
                    : "bg-surface-2 text-subtle"
                }`}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
