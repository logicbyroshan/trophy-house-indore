"use client";

import React, { useState, useRef, useEffect, useId } from "react";
import { IconCheck, IconChevronDown } from "@/components/Icons";

export interface SelectOption {
  id: string;
  label: string;
}

interface SelectProps {
  id: string;
  label: string;
  showLabel?: boolean;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  hint?: string;
  error?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

/**
 * Custom accessible listbox dropdown matching Trophy House surface and gold design tokens.
 */
export default function Select({
  id,
  label,
  showLabel = true,
  value,
  onChange,
  options,
  hint,
  error,
  disabled = false,
  fullWidth = false,
  className = "",
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [focusedIdx, setFocusedIdx] = useState(() =>
    Math.max(0, options.findIndex((o) => o.id === value))
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();
  const descId = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  const selectedOption = options.find((o) => o.id === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const selectOption = (opt: SelectOption) => {
    onChange(opt.id);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        const idx = options.findIndex((o) => o.id === value);
        setFocusedIdx(idx >= 0 ? idx : 0);
        setOpen(true);
      } else {
        const delta = e.key === "ArrowDown" ? 1 : -1;
        setFocusedIdx((prev) => (prev + delta + options.length) % options.length);
      }
    } else if (e.key === "Enter" || e.key === " ") {
      if (open && options[focusedIdx]) {
        e.preventDefault();
        selectOption(options[focusedIdx]);
      }
    }
  };

  return (
    <div
      ref={rootRef}
      className={`${
        fullWidth ? "w-full" : "flex items-center gap-2.5"
      } ${className}`}
    >
      <label
        htmlFor={id}
        className={
          fullWidth
            ? showLabel
              ? "mb-1.5 block text-xs font-semibold tracking-[0.02em] text-text"
              : "sr-only"
            : showLabel
            ? "sr-only sm:not-sr-only sm:shrink-0 sm:text-xs sm:font-medium sm:text-subtle"
            : "sr-only"
        }
      >
        {label}
      </label>

      <div className={`relative ${fullWidth ? "w-full" : "flex-1 sm:flex-none"}`}>
        <button
          ref={triggerRef}
          id={id}
          type="button"
          disabled={disabled}
          aria-label={`${label}: ${selectedOption?.label ?? ""}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-invalid={error ? true : undefined}
          aria-describedby={descId}
          onClick={() => {
            if (disabled) return;
            const idx = options.findIndex((o) => o.id === value);
            setFocusedIdx(idx >= 0 ? idx : 0);
            setOpen((v) => !v);
          }}
          onKeyDown={handleTriggerKeyDown}
          className={`flex h-10 w-full items-center justify-between gap-3 rounded-[6px] border bg-surface px-3.5 text-left text-sm font-medium text-text shadow-xs transition duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-disabled-bg disabled:text-disabled-text ${
            fullWidth ? "" : "sm:min-w-[9.5rem]"
          } ${
            error
              ? "border-error focus:border-error focus:ring-error/25"
              : open
              ? "border-gold ring-2 ring-gold/20"
              : "border-line hover:border-line-gold hover:bg-surface-2/60 focus:border-gold focus:ring-gold/20"
          }`}
        >
          <span className="truncate">{selectedOption?.label}</span>
          <IconChevronDown
            className={`h-4 w-4 shrink-0 text-subtle transition-transform duration-200 ${
              open ? "rotate-180 text-gold-strong" : ""
            }`}
          />
        </button>

        {open && (
          <div
            id={listboxId}
            role="listbox"
            aria-label={label}
            className={`animate-scale-in absolute z-[55] mt-1.5 min-w-[11.5rem] overflow-hidden rounded-md border border-line-gold/45 bg-surface/95 p-1.5 shadow-lg backdrop-blur-xl ${
              fullWidth ? "inset-x-0" : "right-0"
            }`}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.id === value;
              const isFocused = idx === focusedIdx;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setFocusedIdx(idx)}
                  onClick={() => selectOption(opt)}
                  className={`flex w-full items-center justify-between gap-2.5 rounded-[5px] px-3 py-2 text-left text-sm transition focus-visible:outline-none ${
                    isSelected
                      ? "bg-gold-tint font-semibold text-gold-strong"
                      : isFocused
                      ? "bg-surface-2 font-medium text-text"
                      : "font-medium text-muted hover:bg-surface-2 hover:text-text"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <IconCheck className="h-3.5 w-3.5 shrink-0 text-gold-strong" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {error && fullWidth ? (
        <p id={descId} role="alert" className="mt-1.5 text-xs font-medium text-error">
          {error}
        </p>
      ) : hint && fullWidth ? (
        <p id={descId} className="mt-1.5 text-xs text-subtle">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
