"use client";

import React, { forwardRef, useId } from "react";
import { IconSearch, IconClose } from "@/components/Icons";

interface FormInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  size?: "sm" | "md" | "lg";
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  wrapperClassName?: string;
}

const INPUT_SIZES = {
  sm: "h-9 text-xs",
  md: "h-11 text-sm",
  lg: "h-[52px] text-base",
};

export const Input = forwardRef<HTMLInputElement, FormInputProps>(
  function Input(
    {
      label,
      hint,
      error,
      size = "md",
      iconLeft,
      iconRight,
      id,
      className = "",
      wrapperClassName = "",
      disabled,
      required,
      ...rest
    },
    ref
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descId = error
      ? `${inputId}-error`
      : hint
      ? `${inputId}-hint`
      : undefined;

    return (
      <div className={`w-full ${wrapperClassName}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-xs font-semibold tracking-[0.02em] text-text"
          >
            {label}
            {required && (
              <span aria-hidden="true" className="ml-0.5 text-error">
                *
              </span>
            )}
          </label>
        )}
        <div className="relative">
          {iconLeft && (
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle">
              {iconLeft}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={descId}
            className={`w-full rounded-[6px] border bg-surface text-text shadow-xs placeholder:text-subtle transition duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-disabled-bg disabled:text-disabled-text ${
              INPUT_SIZES[size]
            } ${iconLeft ? "pl-10" : "pl-3.5"} ${
              iconRight ? "pr-10" : "pr-3.5"
            } ${
              error
                ? "border-error focus:border-error focus:ring-error/25"
                : "border-line hover:border-line-gold/80 focus:border-gold focus:ring-gold/25"
            } ${className}`}
            {...rest}
          />
          {iconRight && (
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-subtle">
              {iconRight}
            </span>
          )}
        </div>
        {error ? (
          <p id={descId} role="alert" className="mt-1.5 text-xs font-medium text-error">
            {error}
          </p>
        ) : hint ? (
          <p id={descId} className="mt-1.5 text-xs text-subtle">
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);

interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  value: string;
  onValueChange: (val: string) => void;
  size?: "md" | "lg";
  label: string;
  onClear?: () => void;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      value,
      onValueChange,
      size = "md",
      label,
      onClear,
      className = "",
      ...rest
    },
    ref
  ) {
    const isLarge = size === "lg";
    return (
      <div className={`relative w-full ${className}`}>
        <IconSearch
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-subtle ${
            isLarge ? "left-4 h-[18px] w-[18px]" : "left-3.5 h-4 w-4"
          }`}
        />
        <input
          ref={ref}
          type="search"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          aria-label={label}
          className={`w-full rounded-[6px] border border-line bg-surface text-text shadow-xs placeholder:text-subtle transition duration-200 hover:border-line-gold/80 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 ${
            isLarge
              ? "h-[48px] pl-12 pr-12 text-sm sm:text-base"
              : "h-10 pl-10 pr-10 text-sm"
          }`}
          {...rest}
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onValueChange("");
              onClear?.();
            }}
            aria-label="Clear search"
            className={`absolute top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-[6px] text-subtle transition hover:bg-surface-2 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              isLarge ? "right-3.5 h-8 w-8" : "right-2.5 h-7 w-7"
            }`}
          >
            <IconClose className={isLarge ? "h-[18px] w-[18px]" : "h-4 w-4"} />
          </button>
        )}
      </div>
    );
  }
);

export default Input;
