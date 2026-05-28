"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollReveal, RevealItem } from "@/components/motion/ScrollReveal";
import { ease, duration } from "@/lib/utils/motionPresets";

/**
 * Atmospheric rotating quote — single quote at a time, soft cross-fade.
 * Names are placeholder-flagged ("metric to confirm" pattern) per Hallmark
 * honest-copy rule until the user supplies real quotes.
 */
const QUOTES = [
  {
    quote: "Sharper than the bars I grew up next to. Knife work to study.",
    author: "Yuki Tanaka",
    role: "Quote pending real attribution",
  },
  {
    quote: "The Omakase showed up cut three minutes ago. Cold, perfect, fast.",
    author: "Mira Okafor",
    role: "Quote pending real attribution",
  },
  {
    quote: "Rice tempered for the door, not the dining room. They thought about it.",
    author: "Dario Lin",
    role: "Quote pending real attribution",
  },
];

export function TestimonialsSection() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % QUOTES.length), 7000);
    return () => window.clearInterval(id);
  }, []);

  const active = QUOTES[i];

  return (
    <section
      aria-label="Reviews"
      className="relative scroll-mt-24 py-[var(--space-3xl)]"
    >
      <div className="container">
        <ScrollReveal staggerChildren={0.08}>
          <RevealItem>
            <p className="eyebrow">Voices · 3 of many</p>
          </RevealItem>

          <RevealItem>
            <div className="mt-8 relative min-h-[260px] sm:min-h-[200px]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: duration.slow, ease: ease.out }}
                  className="max-w-[44ch]"
                >
                  <blockquote
                    className="font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] leading-[1.08]"
                    style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)" }}
                  >
                    <span aria-hidden className="text-[var(--color-accent)]">"</span>
                    {active.quote}
                    <span aria-hidden className="text-[var(--color-accent)]">"</span>
                  </blockquote>
                  <figcaption className="mt-6 flex items-baseline gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-[0.6875rem] uppercase tracking-[0.15em] text-[var(--color-ink)]">
                      — {active.author}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[0.6875rem] uppercase tracking-[0.1em] text-[var(--color-ink-faint)]">
                      {active.role}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </RevealItem>

          {/* Dots */}
          <RevealItem>
            <div className="mt-6 flex items-center gap-2">
              {QUOTES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setI(idx)}
                  aria-label={`Show review ${idx + 1}`}
                  aria-current={idx === i ? "true" : undefined}
                  className={
                    "h-1.5 rounded-full transition-all duration-[var(--dur-base)] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] " +
                    (idx === i
                      ? "w-8 bg-[var(--color-accent)]"
                      : "w-3 bg-[var(--color-rule-strong)] hover:bg-[var(--color-ink-faint)]")
                  }
                />
              ))}
            </div>
          </RevealItem>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default TestimonialsSection;
