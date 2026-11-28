"use client";

import React, { useState, useRef, useId } from "react";

export interface TabItem {
  id: string;
  label: string;
  badge?: string | number;
  content: React.ReactNode;
}

interface TabsProps {
  items: TabItem[];
  defaultTabId?: string;
  variant?: "underline" | "pills";
  ariaLabel: string;
  className?: string;
}

export default function Tabs({
  items,
  defaultTabId,
  variant = "underline",
  ariaLabel,
  className = "",
}: TabsProps) {
  const [activeId, setActiveId] = useState(defaultTabId ?? items[0]?.id ?? "");
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % items.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + items.length) % items.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = items.length - 1;
    else return;

    e.preventDefault();
    const nextItem = items[nextIdx];
    if (nextItem) {
      setActiveId(nextItem.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const activeItem = items.find((i) => i.id === activeId) ?? items[0];

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={
          variant === "underline"
            ? "rail flex gap-6 overflow-x-auto border-b border-line"
            : "rail inline-flex max-w-full gap-1.5 overflow-x-auto rounded-sm border border-line bg-surface-2 p-1"
        }
      >
        {items.map((item, idx) => {
          const isActive = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={
                variant === "underline"
                  ? `relative whitespace-nowrap pb-3 pt-1 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      isActive
                        ? "font-semibold text-gold-strong"
                        : "text-muted hover:text-text"
                    }`
                  : `inline-flex items-center whitespace-nowrap rounded-[6px] px-4 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      isActive
                        ? "bg-ink text-on-ink shadow-sm"
                        : "text-muted hover:text-text"
                    }`
              }
            >
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span
                  className={`nums ml-1.5 text-xs ${
                    isActive
                      ? variant === "pills"
                        ? "text-gold-bright"
                        : "text-gold-strong"
                      : "text-subtle"
                  }`}
                >
                  {item.badge}
                </span>
              )}
              {variant === "underline" && isActive && (
                <span
                  aria-hidden="true"
                  className="bg-gold-foil absolute inset-x-0 -bottom-px h-[2px] rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${activeItem.id}`}
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          className="pt-5"
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
