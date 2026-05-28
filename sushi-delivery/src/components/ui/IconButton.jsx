"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils/format";

const SIZE_CLASSES = {
  sm: "h-9 w-9 text-[1rem]",
  md: "h-10 w-10 text-[1.125rem]",
  lg: "h-12 w-12 text-[1.25rem]",
};

const VARIANT_CLASSES = {
  ghost:
    "bg-transparent text-[var(--color-ink)] hover:bg-[oklch(96%_0.005_80_/_0.06)] active:bg-[oklch(96%_0.005_80_/_0.1)]",
  glass:
    "glass text-[var(--color-ink)] hover:bg-[var(--glass-paper-2)] active:bg-[var(--color-paper-3)]",
  filled:
    "bg-[var(--color-accent)] text-[var(--color-paper)] hover:bg-[var(--color-accent-hot)] active:bg-[var(--color-accent-deep)]",
};

export const IconButton = forwardRef(function IconButton(
  {
    size = "md",
    variant = "ghost",
    label,
    badge,
    className,
    children,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full",
        "transition-[background-color,transform,box-shadow] duration-[var(--dur-fast)] ease-[cubic-bezier(0.22,1,0.36,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-paper)]",
        "active:translate-y-[1px] disabled:opacity-50 disabled:pointer-events-none",
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {badge != null && badge !== 0 && (
        <span
          aria-hidden
          className="absolute -top-1 -right-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[var(--color-accent)] px-1 text-[10px] font-semibold text-[var(--color-paper)] shadow-[var(--shadow-glow-soft)]"
        >
          {badge}
        </span>
      )}
    </button>
  );
});

export default IconButton;
