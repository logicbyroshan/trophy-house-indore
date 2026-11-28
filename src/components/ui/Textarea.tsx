"use client";

import React, { forwardRef, useId } from "react";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  wrapperClassName?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      label,
      hint,
      error,
      id,
      rows = 4,
      required,
      disabled,
      className = "",
      wrapperClassName = "",
      ...rest
    },
    ref
  ) {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const descId = error
      ? `${fieldId}-error`
      : hint
      ? `${fieldId}-hint`
      : undefined;

    return (
      <div className={`w-full ${wrapperClassName}`}>
        {label && (
          <label
            htmlFor={fieldId}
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
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={descId}
          className={`w-full rounded-sm border bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-text shadow-xs placeholder:text-subtle transition duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-disabled-bg disabled:text-disabled-text ${
            error
              ? "border-error focus:border-error focus:ring-error/25"
              : "border-line hover:border-line-gold/80 focus:border-gold focus:ring-gold/25"
          } ${className}`}
          {...rest}
        />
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

export default Textarea;
