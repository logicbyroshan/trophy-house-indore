"use client";

import React, { useId } from "react";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
}

export function Radio({
  label,
  description,
  id,
  disabled,
  className = "",
  ...rest
}: RadioProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <label
      htmlFor={fieldId}
      className={`group inline-flex items-start gap-3 ${
        disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"
      } ${className}`}
    >
      <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          id={fieldId}
          type="radio"
          disabled={disabled}
          className="peer sr-only"
          {...rest}
        />
        <span
          aria-hidden="true"
          className="h-5 w-5 rounded-full border border-line bg-surface transition duration-200 group-hover:border-line-gold peer-checked:border-gold peer-focus-visible:ring-2 peer-focus-visible:ring-gold peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-2.5 w-2.5 scale-0 rounded-full bg-gold-foil transition-transform duration-200 peer-checked:scale-100"
        />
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
  );
}

interface RadioGroupProps {
  name: string;
  legend: string;
  value: string;
  onChange: (value: string) => void;
  options: RadioOption[];
  orientation?: "vertical" | "horizontal";
  className?: string;
}

export function RadioGroup({
  name,
  legend,
  value,
  onChange,
  options,
  orientation = "vertical",
  className = "",
}: RadioGroupProps) {
  return (
    <fieldset className={className}>
      <legend className="mb-2.5 text-xs font-semibold tracking-[0.02em] text-text">
        {legend}
      </legend>
      <div
        className={
          orientation === "horizontal"
            ? "flex flex-wrap gap-x-6 gap-y-3"
            : "space-y-3"
        }
      >
        {options.map((opt) => (
          <Radio
            key={opt.value}
            name={name}
            value={opt.value}
            label={opt.label}
            description={opt.description}
            disabled={opt.disabled}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}

export default Radio;
