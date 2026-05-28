"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, ArrowDownIcon } from "@/components/ui/Icons";
import { ease, duration } from "@/lib/utils/motionPresets";

const Hero3D = dynamic(
  () => import("@/components/three-d/Hero3D").then((m) => m.Hero3D),
  { ssr: false },
);

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative isolate"
      style={{ minHeight: "100dvh" }}
    >
      {/* 3D / fallback layer — sits BEHIND the text */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Hero3D className="h-full w-full" />
      </div>

      {/* Foreground content */}
      <div className="container relative z-10 flex min-h-[100dvh] flex-col justify-end pb-[clamp(5rem,10vh,8rem)] pt-[clamp(7rem,14vh,10rem)]">
        {/* Small spec line */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.slow, ease: ease.out, delay: 0.15 }}
          className="font-[family-name:var(--font-mono)] text-[0.6875rem] tracking-[0.18em] uppercase text-[var(--color-ink-muted)] flex items-center gap-3"
        >
          <span aria-hidden className="inline-block h-px w-8 bg-[var(--color-accent)]" />
          Tokyo · Open 18:00 – 02:00
        </motion.p>

        {/* Headline */}
        <h1
          className="mt-5 font-[family-name:var(--font-display)] tracking-[var(--tracking-display)] leading-[0.94] max-w-[14ch]"
          style={{ fontSize: "clamp(3rem, 9vw, 7.5rem)" }}
        >
          <motion.span
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.slow, ease: ease.out, delay: 0.2 }}
            className="block"
          >
            Late-night
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.slow, ease: ease.out, delay: 0.32 }}
            className="block"
          >
            sushi,
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.slow, ease: ease.out, delay: 0.44 }}
            className="block text-[var(--color-accent)]"
            style={{
              textShadow:
                "0 0 40px oklch(64% 0.24 25 / 0.45), 0 0 80px oklch(64% 0.24 25 / 0.25)",
            }}
          >
            delivered.
          </motion.span>
        </h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.slow, ease: ease.out, delay: 0.58 }}
          className="mt-7 max-w-[40ch] text-[var(--color-ink-muted)] text-[1.0625rem] leading-[1.55]"
        >
          Hand-cut nigiri, sashimi, and seasonal sets — from a Tokyo kitchen that
          only opens after dark. To your door in 25 minutes.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.slow, ease: ease.out, delay: 0.7 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Button
            as="a"
            href="#popular"
            size="lg"
            rightIcon={<ArrowRightIcon />}
          >
            Order tonight
          </Button>
          <Button
            as="a"
            href="#categories"
            size="lg"
            variant="ghost"
          >
            Explore the menu
          </Button>
        </motion.div>

        {/* Meta row — small spec, anchored bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: duration.slow, ease: ease.out, delay: 1.0 }}
          className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 max-w-[42rem] border-t border-[var(--color-rule)] pt-5"
        >
          <Spec label="Avg. delivery" value="25 min" />
          <Spec label="Open" value="Nightly" />
          <Spec label="Cut to order" value="Yes" hideOnSmall />
        </motion.div>
      </div>

      {/* Scroll cue — desktop only, bottom-right */}
      <motion.a
        href="#categories"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: duration.slow, ease: ease.out, delay: 1.2 }}
        className="hidden md:inline-flex absolute z-10 bottom-8 right-[var(--page-gutter)] items-center gap-2 text-[0.6875rem] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:text-[var(--color-accent)]"
      >
        Scroll
        <motion.span
          aria-hidden
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: ease.inOut }}
          className="inline-flex"
        >
          <ArrowDownIcon />
        </motion.span>
      </motion.a>
    </section>
  );
}

function Spec({ label, value, hideOnSmall }) {
  return (
    <div className={hideOnSmall ? "hidden sm:block" : ""}>
      <p className="font-[family-name:var(--font-mono)] text-[0.625rem] tracking-[0.12em] uppercase text-[var(--color-ink-faint)]">
        {label}
      </p>
      <p className="mt-1 text-[1.0625rem]">{value}</p>
    </div>
  );
}

export default HeroSection;
