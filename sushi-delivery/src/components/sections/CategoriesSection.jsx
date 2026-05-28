"use client";

import { ScrollReveal, RevealItem } from "@/components/motion/ScrollReveal";
import { CategoryCard } from "@/components/ui/CategoryCard";
import { CATEGORIES as MOCK_CATEGORIES } from "@/lib/data/categories";

export function CategoriesSection({ categories = MOCK_CATEGORIES }) {
  const ordered = [...categories].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  const [c0, c1, c2, c3, c4, c5] = ordered;
  return (
    <section
      id="categories"
      aria-label="Sushi categories"
      className="relative scroll-mt-24 py-[var(--space-3xl)]"
    >
      <div className="container">
        {/* Section head — vertical stack, eyebrow above (Hallmark gate 66) */}
        <ScrollReveal staggerChildren={0.08}>
          <RevealItem>
            <p className="eyebrow">Category · 6 of 6</p>
          </RevealItem>
          <RevealItem>
            <h2
              className="mt-4 font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] leading-[1.02] max-w-[18ch]"
              style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)" }}
            >
              The menu, broken down<span className="text-[var(--color-accent)]">.</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-[44ch] text-[var(--color-ink-muted)]">
              Six rooms, each with its own discipline. Browse a category to see
              everything we have tonight.
            </p>
          </RevealItem>
        </ScrollReveal>

        {/* Asymmetric grid — bento-ish but ordinal */}
        <ScrollReveal staggerChildren={0.06} className="mt-[var(--space-2xl)]">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 sm:gap-4 auto-rows-fr">
            {c0 && (
              <RevealItem className="col-span-2 md:col-span-3 md:row-span-2">
                <CategoryCard category={c0} size="lg" />
              </RevealItem>
            )}
            {c1 && (
              <RevealItem className="col-span-1 md:col-span-2">
                <CategoryCard category={c1} size="md" />
              </RevealItem>
            )}
            {c2 && (
              <RevealItem className="col-span-1 md:col-span-1">
                <CategoryCard category={c2} size="md" />
              </RevealItem>
            )}
            {c3 && (
              <RevealItem className="col-span-1 md:col-span-1">
                <CategoryCard category={c3} size="md" />
              </RevealItem>
            )}
            {c4 && (
              <RevealItem className="col-span-1 md:col-span-1">
                <CategoryCard category={c4} size="md" />
              </RevealItem>
            )}
            {c5 && (
              <RevealItem className="col-span-2 md:col-span-1">
                <CategoryCard category={c5} size="md" />
              </RevealItem>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default CategoriesSection;
