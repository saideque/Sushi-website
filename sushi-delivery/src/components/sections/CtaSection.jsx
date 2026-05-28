"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, MapPinIcon } from "@/components/ui/Icons";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function CtaSection() {
  return (
    <section
      aria-label="Order now"
      className="relative scroll-mt-24 py-[var(--space-3xl)]"
    >
      <div className="container">
        <div
          className="relative isolate overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-rule)] px-6 sm:px-10 md:px-14 py-16 sm:py-24"
          style={{
            background:
              "linear-gradient(180deg, oklch(13% 0.014 250) 0%, oklch(11% 0.012 250) 100%)",
          }}
        >
          {/* Atmospheric bloom */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(60% 80% at 50% 100%, oklch(64% 0.24 25 / 0.35) 0%, transparent 70%)",
            }}
          />
          {/* Floating decorative discs */}
          <motion.span
            aria-hidden
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 0.55, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="absolute -left-12 top-1/3 h-32 w-32 rounded-full hidden sm:block"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, oklch(28% 0.05 280) 0%, oklch(15% 0.02 250) 70%)",
              boxShadow: "0 0 60px -10px oklch(64% 0.24 25 / 0.45)",
            }}
          />
          <motion.span
            aria-hidden
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 0.45, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="absolute right-6 bottom-10 h-20 w-20 rounded-full hidden md:block"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, oklch(28% 0.05 280) 0%, oklch(15% 0.02 250) 70%)",
              boxShadow: "0 0 40px -8px oklch(82% 0.10 200 / 0.35)",
            }}
          />

          <ScrollReveal>
            <div className="relative text-center mx-auto max-w-[40rem]">
              <p className="eyebrow justify-center">
                Open · 18:00 — 02:00
              </p>
              <h2
                className="mt-5 font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] leading-[1.0]"
                style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)" }}
              >
                Order tonight.
                <br />
                <span className="text-[var(--color-accent)]">25 minutes.</span>
              </h2>
              <p className="mt-6 max-w-[42ch] mx-auto text-[var(--color-ink-muted)] text-[1.0625rem]">
                The kitchen is open. Bring it home, hand-cut and on time.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <Button as="a" href="#popular" size="lg" rightIcon={<ArrowRightIcon />}>
                  Start an order
                </Button>
                <Button as="a" href="#" size="lg" variant="ghost" leftIcon={<MapPinIcon />}>
                  Check delivery
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
