"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  IconCalendar,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
} from "@/components/Icons";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const mm = String(monthIndex + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

/**
 * Formats an ISO YYYY-MM-DD date deterministically (avoids locale hydration mismatch).
 */
export function formatDisplayDate(iso: string): string {
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const monthName = SHORT_MONTHS[monthIdx];
  if (!monthName || !year || !day) return iso;
  return `${day} ${monthName} ${year}`;
}

interface DatePickerProps {
  value: string | null;
  onChange: (value: string | null) => void;
  label?: string;
  placeholder?: string;
  tone?: "surface" | "ink";
  disablePast?: boolean;
  className?: string;
}

/**
 * Custom architectural calendar popover matching Trophy House luxury design tokens.
 */
export default function DatePicker({
  value,
  onChange,
  label = "Select date",
  placeholder = "Choose target date (optional)",
  tone = "surface",
  disablePast = true,
  className = "",
}: DatePickerProps) {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);
  const todayIso = toIsoDate(today.getFullYear(), today.getMonth(), today.getDate());

  const initialDate = useMemo(() => {
    if (value) {
      const [y, m] = value.split("-").map(Number);
      if (y && m) return { year: y, month: m - 1 };
    }
    return { year: today.getFullYear(), month: today.getMonth() };
  }, [value, today]);

  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(initialDate.year);
  const [viewMonth, setViewMonth] = useState(initialDate.month);
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogId = useId();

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

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const leadingEmpty = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const selectPresetDays = (offsetDays: number) => {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offsetDays);
    const iso = toIsoDate(d.getFullYear(), d.getMonth(), d.getDate());
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
    onChange(iso);
    setOpen(false);
  };

  const isInk = tone === "ink";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        onClick={() => setOpen((v) => !v)}
        className={`flex min-h-[42px] w-full items-center justify-between gap-3 rounded-[6px] border px-3.5 py-2 text-left text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm ${
          isInk
            ? open
              ? "border-gold-bright bg-white/[0.08] text-on-ink ring-2 ring-gold/25"
              : value
              ? "border-gold/60 bg-white/[0.07] text-gold-champagne hover:border-gold-bright"
              : "border-on-ink-subtle/30 bg-white/[0.04] text-on-ink-muted hover:border-gold/60 hover:text-on-ink"
            : open
            ? "border-gold bg-surface text-text ring-2 ring-gold/20"
            : "border-line bg-surface text-text shadow-xs hover:border-line-gold"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <IconCalendar
            className={`h-4 w-4 shrink-0 ${
              isInk ? "text-gold-bright" : "text-gold-strong"
            }`}
          />
          <span className="truncate">
            {value ? formatDisplayDate(value) : placeholder}
          </span>
        </span>
        <IconChevronDown
          className={`h-4 w-4 shrink-0 opacity-75 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id={dialogId}
          role="dialog"
          aria-label="Event date calendar"
          className={`animate-scale-in absolute left-0 z-[55] mt-2 w-[18.5rem] max-w-[calc(100vw-2rem)] rounded-md border p-3.5 shadow-lg ${
            isInk
              ? "border-gold/45 bg-ink-2 text-on-ink"
              : "border-line-gold/55 bg-surface text-text"
          }`}
        >
          {/* Calendar Month Header */}
          <div className="flex items-center justify-between gap-2 pb-2.5">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-[5px] border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                isInk
                  ? "border-on-ink-subtle/30 bg-white/[0.05] text-on-ink-muted hover:border-gold/60 hover:text-on-ink"
                  : "border-line bg-surface-2 text-muted hover:border-line-gold hover:text-text"
              }`}
            >
              <IconChevronLeft className="h-4 w-4" />
            </button>

            <span
              className={`font-display text-sm font-semibold ${
                isInk ? "text-on-ink" : "text-text"
              }`}
            >
              {MONTHS[viewMonth]} {viewYear}
            </span>

            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-[5px] border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                isInk
                  ? "border-on-ink-subtle/30 bg-white/[0.05] text-on-ink-muted hover:border-gold/60 hover:text-on-ink"
                  : "border-line bg-surface-2 text-muted hover:border-line-gold hover:text-text"
              }`}
            >
              <IconChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div
            className={`grid grid-cols-7 gap-1 border-t pt-2.5 text-center ${
              isInk ? "border-on-ink-subtle/20" : "border-line-soft"
            }`}
          >
            {WEEKDAYS.map((day) => (
              <span
                key={day}
                className={`pb-1 text-[0.65rem] font-semibold uppercase tracking-wider ${
                  isInk ? "text-on-ink-subtle" : "text-subtle"
                }`}
              >
                {day}
              </span>
            ))}

            {Array.from({ length: leadingEmpty }).map((_, idx) => (
              <span key={`empty-${idx}`} aria-hidden="true" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const iso = toIsoDate(viewYear, viewMonth, dayNum);
              const dateObj = new Date(viewYear, viewMonth, dayNum);
              const isPast = disablePast && dateObj < today;
              const isSelected = value === iso;
              const isToday = iso === todayIso;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isPast}
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                  aria-pressed={isSelected}
                  className={`nums flex h-8 w-full items-center justify-center rounded-[5px] text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    isSelected
                      ? "bg-gold-foil font-semibold text-ink-deep shadow-xs"
                      : isPast
                      ? isInk
                        ? "cursor-not-allowed text-on-ink-subtle/35"
                        : "cursor-not-allowed text-disabled-text/60"
                      : isToday
                      ? isInk
                        ? "border border-gold-bright/60 bg-gold/15 font-semibold text-gold-champagne hover:bg-gold/25"
                        : "border border-gold/60 bg-gold-tint font-semibold text-gold-strong hover:bg-gold-tint"
                      : isInk
                      ? "font-medium text-on-ink hover:bg-white/[0.1] hover:text-gold-bright"
                      : "font-medium text-text hover:bg-surface-2 hover:text-gold-strong"
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          {/* Footer Quick Actions */}
          <div
            className={`mt-3 flex items-center justify-between gap-2 border-t pt-2.5 ${
              isInk ? "border-on-ink-subtle/20" : "border-line-soft"
            }`}
          >
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => selectPresetDays(7)}
                className={`rounded-[4px] border px-2 py-1 text-[11px] font-medium transition ${
                  isInk
                    ? "border-on-ink-subtle/30 bg-white/[0.05] text-on-ink-muted hover:border-gold/60 hover:text-on-ink"
                    : "border-line-soft bg-surface-2 text-muted hover:border-line-gold hover:text-text"
                }`}
              >
                +1 week
              </button>
              <button
                type="button"
                onClick={() => selectPresetDays(30)}
                className={`rounded-[4px] border px-2 py-1 text-[11px] font-medium transition ${
                  isInk
                    ? "border-on-ink-subtle/30 bg-white/[0.05] text-on-ink-muted hover:border-gold/60 hover:text-on-ink"
                    : "border-line-soft bg-surface-2 text-muted hover:border-line-gold hover:text-text"
                }`}
              >
                +1 month
              </button>
            </div>
            {value && (
              <button
                type="button"
                onClick={() => {
                  onChange(null);
                  setOpen(false);
                }}
                className={`text-[11px] font-semibold transition ${
                  isInk
                    ? "text-gold-bright hover:text-on-ink"
                    : "text-gold-strong hover:text-text"
                }`}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
