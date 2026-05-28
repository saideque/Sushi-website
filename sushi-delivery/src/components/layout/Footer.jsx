"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { InstagramIcon, TwitterIcon } from "@/components/ui/Icons";

const COLUMNS = [
  {
    title: "Menu",
    items: [
      { label: "Nigiri", href: "#categories" },
      { label: "Maki", href: "#categories" },
      { label: "Sashimi", href: "#categories" },
      { label: "Sets", href: "#categories" },
      { label: "Sake", href: "#categories" },
    ],
  },
  {
    title: "Order",
    items: [
      { label: "Popular tonight", href: "#popular" },
      { label: "Promotions", href: "#promotions" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Delivery zones", href: "#" },
    ],
  },
  {
    title: "Studio",
    items: [
      { label: "About", href: "#" },
      { label: "Chef's notes", href: "#" },
      { label: "Press", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-[var(--color-rule)]">
      <div className="container py-[var(--space-3xl)] pb-[var(--space-xl)]">
        {/* Statement line */}
        <ScrollReveal>
          <p
            className="font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] leading-[1.0] max-w-[18ch]"
            style={{ fontSize: "clamp(2.25rem, 6.5vw, 5rem)" }}
          >
            Built for the dark.
            <span aria-hidden className="text-[var(--color-accent)]">.</span>
          </p>
          <p className="mt-5 max-w-[36ch] text-[var(--color-ink-muted)]">
            Late-night sushi, hand-cut and delivered between dusk and 2am.
            Tokyo recipes, every neighbourhood.
          </p>
        </ScrollReveal>

        {/* Columns */}
        <div className="mt-[var(--space-2xl)] grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-[var(--color-accent)] shadow-[var(--shadow-glow-soft)]" />
              <span className="font-[family-name:var(--font-display)] text-[1.25rem] tracking-[-0.02em]">Kage</span>
              <span aria-hidden className="font-[family-name:var(--font-jp)] text-[var(--color-accent)] text-[0.95rem]">影</span>
            </div>
            <p className="mt-3 text-[0.8125rem] text-[var(--color-ink-faint)] max-w-[26ch]">
              "Kage" — shadow. A bar that lives between the city and the sea.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-rule)] hover:border-[var(--color-rule-strong)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-rule)] hover:border-[var(--color-rule-strong)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
              >
                <TwitterIcon />
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h6 className="text-[0.6875rem] font-[family-name:var(--font-mono)] uppercase tracking-[0.1em] text-[var(--color-ink-faint)]">
                {col.title}
              </h6>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[0.875rem] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:text-[var(--color-accent)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Meta row */}
        <div className="mt-[var(--space-2xl)] pt-5 border-t border-[var(--color-rule)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-[0.75rem] font-[family-name:var(--font-mono)] uppercase tracking-[0.08em] text-[var(--color-ink-faint)]">
            © 2026 Kage Studio · All rights reserved.
          </p>
          <ul className="flex items-center gap-5 text-[0.75rem] text-[var(--color-ink-faint)]">
            <li><a href="#" className="hover:text-[var(--color-ink)]">Privacy</a></li>
            <li><a href="#" className="hover:text-[var(--color-ink)]">Terms</a></li>
            <li><a href="#" className="hover:text-[var(--color-ink)]">Status</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom glow line */}
      <motion.div
        aria-hidden
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-full origin-left"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, oklch(64% 0.24 25 / 0.7) 50%, transparent 100%)",
        }}
      />
    </footer>
  );
}

export default Footer;
