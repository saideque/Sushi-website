"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, ClockIcon, SparkleIcon } from "@/components/ui/Icons";

export function PromotionsSection({ promotion }) {
  if (!promotion) return null;

  return (
    <section
      id="promotions"
      aria-label="Tonight's promotion"
      className="relative scroll-mt-24 py-[var(--space-3xl)]"
    >
      <div className="container">
        <ScrollReveal>
          <div
            className="relative isolate overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-rule-strong)]"
            style={{
              background:
                "linear-gradient(120deg, oklch(15% 0.014 250) 0%, oklch(18% 0.018 250) 60%, oklch(15% 0.014 250) 100%)",
            }}
          >
            {/* Neon stroke */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[var(--radius-xl)]"
              style={{
                boxShadow:
                  "inset 0 0 0 1px oklch(64% 0.24 25 / 0.45), 0 0 80px -20px oklch(64% 0.24 25 / 0.55)",
              }}
            />
            {/* Backdrop bloom */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(60% 80% at 90% 50%, oklch(64% 0.24 25 / 0.30) 0%, transparent 60%), " +
                  "radial-gradient(40% 70% at 10% 90%, oklch(82% 0.10 200 / 0.18) 0%, transparent 60%)",
              }}
            />
            {/* Backdrop kanji */}
            <span
              aria-hidden
              className="absolute pointer-events-none select-none font-[family-name:var(--font-jp)] text-[var(--color-accent)] opacity-[0.08]"
              style={{
                right: "-0.05em",
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: "clamp(10rem, 26vw, 22rem)",
                lineHeight: 1,
              }}
            >
              夜
            </span>

            <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-8 p-7 sm:p-10 md:p-14">
              <div>
                <p className="eyebrow text-[var(--color-accent-hot)]">
                  Tonight only · 22:00 — close
                </p>
                <motion.h2
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] leading-[1.0]"
                  style={{ fontSize: "clamp(2.25rem, 6.5vw, 4.25rem)" }}
                >
                  {promotion.title}
                </motion.h2>
                <p className="mt-5 max-w-[42ch] text-[var(--color-ink-muted)] text-[1.0625rem]">
                  {promotion.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button as="a" href={promotion.cta_href} size="lg" rightIcon={<ArrowRightIcon />}>
                    {promotion.cta_label}
                  </Button>
                  <a
                    href="#how-it-works"
                    className="inline-flex items-center gap-2 text-[0.8125rem] font-[family-name:var(--font-mono)] uppercase tracking-[0.08em] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:text-[var(--color-accent)]"
                  >
                    How delivery works
                    <ArrowRightIcon />
                  </a>
                </div>
              </div>

              {/* Spec column */}
              <div className="grid grid-cols-2 md:grid-cols-1 gap-3 self-end">
                <SpecRow icon={<ClockIcon />} label="Window" value="22:00 — 02:00" />
                <SpecRow icon={<SparkleIcon />} label="Pieces" value="12 · chef's hand" />
                <SpecRow icon={<ClockIcon />} label="Delivery" value="25 min average" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function SpecRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-4">
      <span
        aria-hidden
        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-paper-3)] text-[var(--color-accent)] text-[1.125rem] flex-shrink-0"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-[family-name:var(--font-mono)] text-[0.625rem] uppercase tracking-[0.12em] text-[var(--color-ink-faint)]">
          {label}
        </p>
        <p className="mt-1 text-[0.9375rem] truncate">{value}</p>
      </div>
    </div>
  );
}

export default PromotionsSection;
