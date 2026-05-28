"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils/format";

/**
 * GlassCard — reusable surface for any glassmorphism container.
 * `strong` toggles a denser blur/saturate, used for sticky chrome.
 * `hoverable` adds a soft accent halo + lift on hover.
 */
export const GlassCard = forwardRef(function GlassCard(
  { as: Tag = "div", strong = false, hoverable = false, className, children, ...rest },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={cn(
        strong ? "glass-strong" : "glass",
        "rounded-[var(--radius-lg)] border border-[oklch(96%_0.005_80_/_0.06)]",
        "transition-[transform,box-shadow,border-color] duration-[var(--dur-base)] ease-[cubic-bezier(0.22,1,0.36,1)]",
        hoverable &&
          "hover:-translate-y-1 hover:shadow-[var(--shadow-glow)] hover:border-[oklch(64%_0.24_25_/_0.45)]",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
});

export default GlassCard;
