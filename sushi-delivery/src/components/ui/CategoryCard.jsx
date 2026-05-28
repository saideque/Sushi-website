"use client";

import { motion } from "framer-motion";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function CategoryCard({ category, size = "md" }) {
  const heights = {
    sm: "min-h-[200px]",
    md: "min-h-[240px] sm:min-h-[280px]",
    lg: "min-h-[320px] sm:min-h-[380px]",
  };

  return (
    <motion.a
      href={`#popular`}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative isolate flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-5 sm:p-6 transition-[border-color,box-shadow,transform] duration-[var(--dur-base)] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[oklch(64%_0.24_25_/_0.4)] hover:shadow-[var(--shadow-glow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] ${heights[size]}`}
    >
      {/* Backdrop kanji */}
      <span
        aria-hidden
        className="absolute pointer-events-none font-[family-name:var(--font-jp)] select-none"
        style={{
          right: "-0.1em",
          bottom: "-0.12em",
          fontSize: "clamp(8rem, 22vw, 18rem)",
          lineHeight: 1,
          color: category.accent,
          opacity: 0.08,
          transition: "opacity var(--dur-base) var(--ease-out)",
        }}
      >
        {category.jp}
      </span>
      {/* Soft glow on hover */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-[var(--dur-base)]"
        style={{
          background: `radial-gradient(60% 50% at 100% 100%, ${category.accent}22 0%, transparent 70%)`,
        }}
      />

      {/* Header */}
      <div className="relative">
        <p className="font-[family-name:var(--font-mono)] text-[0.6875rem] tracking-[0.12em] uppercase text-[var(--color-ink-faint)]">
          {String(category.position).padStart(2, "0")} · {category.count} items
        </p>
      </div>

      {/* Title block */}
      <div className="relative">
        <p
          aria-hidden
          className="font-[family-name:var(--font-jp)] text-[1rem] mb-2"
          style={{ color: category.accent }}
        >
          {category.jp}
        </p>
        <h3 className="font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] leading-[0.96] text-[2rem] sm:text-[2.5rem]">
          {category.name}
        </h3>
        <p className="mt-2 text-[0.8125rem] text-[var(--color-ink-muted)] max-w-[24ch]">
          {category.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[0.75rem] font-[family-name:var(--font-mono)] uppercase tracking-[0.08em] text-[var(--color-ink-muted)] group-hover:text-[var(--color-accent)] transition-colors">
          Browse
          <ArrowRightIcon className="transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.a>
  );
}

export default CategoryCard;
