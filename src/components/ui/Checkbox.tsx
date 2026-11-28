"use client";

import React, { useId } from "react";
import { IconCheck } from "@/components/Icons";

interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
  error?: string;
}

export default function Checkbox({
  label,
  description,
  error,
  id,
  checked,
  disabled,
  className = "",
  ...rest
}: CheckboxProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <div className={className}>
      <label
        htmlFor={fieldId}
        className={`group inline-flex items-start gap-3 ${
          disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"
        }`}
      >
        <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            id={fieldId}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            className="peer sr-only"
            {...rest}
          />
          <span
            aria-hidden="true"
            className={`flex h-5 w-5 items-center justify-center rounded-[6px] border transition duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-gold peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg ${
              error
                ? "border-error bg-surface"
                : checked
                ? "border-gold bg-gold-foil shadow-xs"
                : "border-line bg-surface group-hover:border-line-gold peer-checked:border-gold peer-checked:bg-gold"
            }`}
          />
          {/* Checked glyph fallback via sibling selector */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-ink-deep opacity-0 transition-opacity duration-150 peer-checked:opacity-100"
          >
            <IconCheck className="h-3.5 w-3.5" />
          </span>
        </span>
        <span className="select-none">
          <span className="block text-sm font-medium leading-snug text-text">
            {label}
          </span>
          {description && (
            <span className="mt-0.5 block text-xs leading-relaxed text-subtle">
              {description}
            </span>
          )}
        </span>
      </label>
      {error && (
        <p role="alert" className="mt-1.5 pl-8 text-xs font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}
