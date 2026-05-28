"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils/format";

/**
 * Button — 8-state primitive.
 * variants: primary | ghost | outline | danger
 * sizes:    sm | md | lg
 *
 * States covered: default · hover · :focus-visible · :active · disabled · loading · error · success
 */

const VARIANT_CLASSES = {
  primary:
    "bg-[var(--color-accent)] text-[var(--color-paper)] hover:bg-[var(--color-accent-hot)] active:bg-[var(--color-accent-deep)]",
  ghost:
    "bg-transparent text-[var(--color-ink)] border border-[var(--color-rule)] hover:border-[var(--color-rule-strong)] hover:bg-[oklch(96%_0.005_80_/_0.04)] active:bg-[oklch(96%_0.005_80_/_0.08)]",
  outline:
    "bg-transparent text-[var(--color-accent)] border border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)] active:bg-[var(--color-accent-soft)]",
  danger:
    "bg-[var(--color-danger)] text-[var(--color-paper)] hover:bg-[var(--color-accent-hot)]",
};

const SIZE_CLASSES = {
  sm: "h-9 px-4 text-[0.875rem]",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-7 text-[1rem]",
};

export const Button = forwardRef(function Button(
  {
    as: Tag = "button",
    variant = "primary",
    size = "md",
    loading = false,
    success = false,
    error = false,
    leftIcon,
    rightIcon,
    className,
    children,
    disabled,
    type,
    ...rest
  },
  ref
) {
  const isButton = Tag === "button";
  const dataState = success ? "success" : error ? "error" : loading ? "loading" : undefined;

  return (
    <Tag
      ref={ref}
      type={isButton ? type ?? "button" : undefined}
      disabled={isButton ? disabled || loading : undefined}
      aria-busy={loading ? "true" : undefined}
      data-state={dataState}
      className={cn(
        "btn",
        "inline-flex items-center justify-center gap-2 rounded-full font-medium leading-none",
        "transition-[transform,background-color,border-color,box-shadow] duration-[var(--dur-base)]",
        "ease-[cubic-bezier(0.22,1,0.36,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-paper)]",
        "active:translate-y-[1px]",
        "disabled:opacity-50 disabled:pointer-events-none",
        "data-[state=loading]:opacity-90 data-[state=loading]:cursor-progress",
        "data-[state=success]:bg-[var(--color-success)] data-[state=success]:text-[var(--color-paper)]",
        "data-[state=error]:bg-[var(--color-danger)] data-[state=error]:text-[var(--color-paper)]",
        "whitespace-nowrap",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        variant === "primary" && "shadow-[var(--shadow-glow)]",
        className,
      )}
      {...rest}
    >
      {loading ? (
        <span aria-hidden className="inline-block h-4 w-4 rounded-full border-2 border-current border-r-transparent animate-spin" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!loading && rightIcon}
    </Tag>
  );
});

export default Button;
