"use client";

import { useMemo, useState } from "react";
import { ScrollReveal, RevealItem } from "@/components/motion/ScrollReveal";
import { ProductCard } from "@/components/ui/ProductCard";
import { CATEGORIES } from "@/lib/data/categories";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "cat-nigiri", label: "Nigiri" },
  { id: "cat-maki", label: "Maki" },
  { id: "cat-sashimi", label: "Sashimi" },
  { id: "cat-sets", label: "Sets" },
];

export function PopularSection({ products }) {
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    const popular = products.filter((p) => p.is_popular);
    if (filter === "all") return popular;
    return products.filter((p) => p.category_id === filter);
  }, [products, filter]);

  return (
    <section
      id="popular"
      aria-label="Popular tonight"
      className="relative scroll-mt-24 py-[var(--space-3xl)] border-t border-[var(--color-rule)]"
    >
      <div className="container">
        {/* Section head + filters in a single row on desktop */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <ScrollReveal staggerChildren={0.08}>
            <RevealItem>
              <p className="eyebrow">Popular tonight · 21:48</p>
            </RevealItem>
            <RevealItem>
              <h2
                className="mt-4 font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] leading-[1.02] max-w-[18ch]"
                style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)" }}
              >
                Cuts the city is choosing now<span className="text-[var(--color-accent)]">.</span>
              </h2>
            </RevealItem>
          </ScrollReveal>

          {/* Filter pills */}
          <ScrollReveal>
            <RevealItem>
              <div
                role="tablist"
                aria-label="Filter popular by category"
                className="flex flex-wrap items-center gap-1.5 -mx-1"
              >
                {FILTERS.map((f) => {
                  const active = f.id === filter;
                  return (
                    <button
                      key={f.id}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(f.id)}
                      className={
                        "inline-flex items-center px-3.5 py-1.5 text-[0.8125rem] rounded-full border transition-[background-color,border-color,color,transform] duration-[var(--dur-fast)] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] " +
                        (active
                          ? "bg-[var(--color-accent)] border-[var(--color-accent)] text-[var(--color-paper)]"
                          : "bg-transparent border-[var(--color-rule)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-rule-strong)]")
                      }
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </RevealItem>
          </ScrollReveal>
        </div>

        {/* Grid */}
        <ScrollReveal staggerChildren={0.06} className="mt-[var(--space-2xl)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.length === 0 ? (
              <RevealItem className="col-span-full">
                <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-rule)] p-10 text-center">
                  <p className="text-[var(--color-ink-muted)]">
                    Nothing in this category tonight. Try another.
                  </p>
                </div>
              </RevealItem>
            ) : (
              filtered.map((product, i) => (
                <RevealItem key={product.id}>
                  <ProductCard product={product} priority={i < 3} />
                </RevealItem>
              ))
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default PopularSection;
