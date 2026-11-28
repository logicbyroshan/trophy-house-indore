"use client";

import React from "react";
import { IconChevronDown } from "@/components/Icons";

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
  const descId = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div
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
        <select
          id={id}
          aria-label={label}
          value={value}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={descId}
          onChange={(e) => onChange(e.target.value)}
          className={`h-11 w-full cursor-pointer appearance-none border bg-surface pl-4 pr-10 text-sm font-medium text-text shadow-sm transition duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-disabled-bg disabled:text-disabled-text ${
            fullWidth ? "rounded-sm" : "rounded-sm sm:w-auto"
          } ${
            error
              ? "border-error focus:border-error focus:ring-error/25"
              : "border-line hover:border-line-gold/80 focus:border-gold focus:ring-gold/25"
          }`}
        >
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
        <IconChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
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
