"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { HeartIcon, PlusIcon, CheckIcon } from "@/components/ui/Icons";
import { useCart } from "@/lib/store/CartContext";
import { useFavorites } from "@/lib/store/FavoritesContext";
import { formatPrice, cn } from "@/lib/utils/format";

const ACCENT_BY_CATEGORY = {
  "cat-nigiri":  "oklch(64% 0.24 25)",
  "cat-maki":    "oklch(72% 0.28 22)",
  "cat-sashimi": "oklch(64% 0.24 25)",
  "cat-temaki":  "oklch(82% 0.10 200)",
  "cat-sets":    "oklch(72% 0.28 22)",
  "cat-sake":    "oklch(82% 0.10 200)",
};

export function ProductCard({ product, priority = false }) {
  const { addItem } = useCart();
  const { isFavorite, toggle } = useFavorites();
  const [justAdded, setJustAdded] = useState(false);

  const accent = ACCENT_BY_CATEGORY[product.category_id] || "var(--color-accent)";
  const fav = isFavorite(product.id);

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(product, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-rule)] bg-[var(--color-paper-2)] focus-within:border-[var(--color-rule-strong)] hover:border-[oklch(64%_0.24_25_/_0.35)] hover:shadow-[var(--shadow-lift)] transition-[border-color,box-shadow,transform] duration-[var(--dur-base)] ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      {/* Visual — CSS-art plate with kanji center */}
      <div className="relative aspect-[5/4] overflow-hidden">
        <PlateGlyph kanji={product.jp} accent={accent} priority={priority} />

        {/* Badge top-left */}
        {product.badge && (
          <Badge
            tone={product.badge === "Signature" ? "accent" : product.badge.includes("Seasonal") ? "cyber" : "accent"}
            className="absolute top-3 left-3"
          >
            {product.badge}
          </Badge>
        )}

        {/* Favorite button top-right */}
        <button
          type="button"
          aria-label={fav ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
          aria-pressed={fav}
          onClick={(e) => { e.preventDefault(); toggle(product); }}
          className={cn(
            "absolute top-3 right-3 h-9 w-9 inline-flex items-center justify-center rounded-full",
            "glass border border-[oklch(96%_0.005_80_/_0.08)]",
            "hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]",
            "transition-[color,border-color,transform] duration-[var(--dur-fast)] active:scale-[0.94]",
            fav ? "text-[var(--color-accent)] border-[var(--color-accent)]" : "text-[var(--color-ink-muted)]",
          )}
        >
          <HeartIcon filled={fav} />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-[1.125rem] tracking-[-0.015em] leading-none">
              {product.name}
            </h3>
            <p className="mt-1 font-[family-name:var(--font-jp)] text-[0.875rem] text-[var(--color-ink-faint)]">
              {product.jp}
            </p>
          </div>
          <p className="font-[family-name:var(--font-mono)] text-[0.9375rem] text-[var(--color-ink)] tabular-nums whitespace-nowrap">
            {formatPrice(product.price_cents, product.currency)}
          </p>
        </div>

        <p className="text-[0.8125rem] text-[var(--color-ink-muted)] line-clamp-2 leading-[1.5]">
          {product.description}
        </p>

        <div className="mt-1 flex items-center justify-between gap-3">
          <span className="font-[family-name:var(--font-mono)] text-[0.6875rem] text-[var(--color-ink-faint)] uppercase tracking-[0.08em]">
            {product.pieces > 1 ? `${product.pieces} pcs` : "Single"}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.8125rem] font-medium leading-none",
              "border transition-[background-color,border-color,color,transform] duration-[var(--dur-fast)] ease-[cubic-bezier(0.22,1,0.36,1)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]",
              "active:translate-y-[1px]",
              justAdded
                ? "bg-[var(--color-success)] border-[var(--color-success)] text-[var(--color-paper)]"
                : "bg-[var(--color-paper-3)] border-[var(--color-rule-strong)] text-[var(--color-ink)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-[var(--color-paper)]",
            )}
          >
            {justAdded ? <CheckIcon /> : <PlusIcon />}
            <span>{justAdded ? "Added" : "Add"}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Tier-A CSS-art plate. A circular puck with radial accent + kanji center.
 * Replaces stock photography with restraint until real images exist.
 */
function PlateGlyph({ kanji, accent }) {
  return (
    <div
      className="relative h-full w-full"
      style={{
        background:
          "radial-gradient(60% 50% at 50% 40%, oklch(20% 0.018 250) 0%, oklch(13% 0.012 250) 60%, oklch(10% 0.012 250) 100%)",
      }}
    >
      {/* Plate */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: "78%",
          aspectRatio: "1 / 1",
          background:
            `radial-gradient(circle at 32% 28%, oklch(22% 0.02 250) 0%, oklch(14% 0.014 250) 60%, oklch(11% 0.012 250) 100%)`,
          boxShadow:
            `0 0 0 1px oklch(96% 0.005 80 / 0.04), inset 0 1px 0 0 oklch(96% 0.005 80 / 0.05), 0 0 60px -6px ${accent}55`,
        }}
      />
      {/* Accent halo */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: "120%",
          aspectRatio: "1 / 1",
          background: `radial-gradient(circle, ${accent}22 0%, transparent 50%)`,
          filter: "blur(8px)",
        }}
      />
      {/* Kanji */}
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-[family-name:var(--font-jp)]"
        style={{
          fontSize: "clamp(3rem, 7vw, 5rem)",
          color: accent,
          textShadow: `0 0 30px ${accent}66, 0 0 60px ${accent}33`,
        }}
      >
        {kanji}
      </span>

      {/* Scanline texture */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08] pointer-events-none mix-blend-overlay"
        style={{
          background:
            "repeating-linear-gradient(to bottom, transparent 0 2px, oklch(96% 0.005 80) 2px 3px)",
        }}
      />
    </div>
  );
}

export default ProductCard;
