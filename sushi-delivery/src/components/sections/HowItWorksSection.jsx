"use client";

import { ScrollReveal, RevealItem } from "@/components/motion/ScrollReveal";

const STEPS = [
  {
    n: "01",
    title: "Pick",
    description: "Browse what's open tonight. Build your set, or trust the chef.",
    glyph: "選",
  },
  {
    n: "02",
    title: "Craft",
    description: "Cut to order. Rice tempered. Knives sharpened minutes ago.",
    glyph: "作",
  },
  {
    n: "03",
    title: "Arrive",
    description: "Delivered in 25 minutes. Cold pack, warm hand-off.",
    glyph: "届",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-label="How it works"
      className="relative scroll-mt-24 py-[var(--space-3xl)] border-t border-[var(--color-rule)]"
    >
      <div className="container">
        <ScrollReveal staggerChildren={0.08}>
          <RevealItem>
            <p className="eyebrow">How it works · three steps</p>
          </RevealItem>
          <RevealItem>
            <h2
              className="mt-4 font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] leading-[1.02] max-w-[18ch]"
              style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)" }}
            >
              From kitchen to door<span className="text-[var(--color-accent)]">.</span>
            </h2>
          </RevealItem>
        </ScrollReveal>

        <ScrollReveal staggerChildren={0.12} className="mt-[var(--space-2xl)]">
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STEPS.map((step) => (
              <RevealItem key={step.n}>
                <StepCard step={step} />
              </RevealItem>
            ))}
          </ol>
        </ScrollReveal>

        {/* Stat row — labeled placeholder values where they'd be invented */}
        <ScrollReveal staggerChildren={0.06} className="mt-[var(--space-2xl)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-8 pt-8 border-t border-[var(--color-rule)]">
            <RevealItem>
              <Stat label="Average delivery" value="25" unit="min" verified />
            </RevealItem>
            <RevealItem>
              <Stat label="Cut to order" value="100" unit="%" verified />
            </RevealItem>
            <RevealItem>
              <Stat label="Operating hours" value="18 — 02" unit="JST" verified />
            </RevealItem>
            <RevealItem>
              <Stat label="Customer reviews" value="—" unit="metric to confirm" />
            </RevealItem>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function StepCard({ step }) {
  return (
    <li className="relative isolate overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6 sm:p-7 min-h-[260px] flex flex-col justify-between">
      {/* Backdrop glyph */}
      <span
        aria-hidden
        className="absolute pointer-events-none select-none font-[family-name:var(--font-jp)] text-[var(--color-accent)] opacity-[0.07]"
        style={{
          right: "-0.05em",
          bottom: "-0.18em",
          fontSize: "clamp(10rem, 18vw, 14rem)",
          lineHeight: 1,
        }}
      >
        {step.glyph}
      </span>

      <div className="relative flex items-center gap-3">
        <span className="font-[family-name:var(--font-mono)] text-[0.6875rem] tracking-[0.15em] text-[var(--color-accent)]">
          {step.n}
        </span>
        <span aria-hidden className="h-px w-12 bg-[var(--color-rule-strong)]" />
      </div>

      <div className="relative">
        <h3 className="font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] text-[2rem] leading-none">
          {step.title}
        </h3>
        <p className="mt-3 max-w-[28ch] text-[0.9375rem] text-[var(--color-ink-muted)] leading-[1.55]">
          {step.description}
        </p>
      </div>
    </li>
  );
}

function Stat({ label, value, unit, verified = false }) {
  return (
    <div>
      <p className="font-[family-name:var(--font-mono)] text-[0.625rem] tracking-[0.12em] uppercase text-[var(--color-ink-faint)]">
        {label}
      </p>
      <p
        className={
          "mt-2 font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] leading-none " +
          (verified ? "" : "text-[var(--color-ink-faint)]")
        }
        style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
      >
        {value}{" "}
        <span className="text-[0.4em] text-[var(--color-ink-muted)] font-[family-name:var(--font-mono)] uppercase tracking-[0.08em] align-middle">
          {unit}
        </span>
      </p>
    </div>
  );
}

export default HowItWorksSection;
