"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { ease, duration } from "@/lib/utils/motionPresets";
import { CloseIcon, ArrowRightIcon, HeartIcon, CartIcon, UserIcon } from "@/components/ui/Icons";

export function MobileMenu({ open, onClose, links, onAuth, onFavorites, onCart }) {
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose?.(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: duration.base, ease: ease.out }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
          className="fixed inset-0 z-[95] flex flex-col"
          style={{
            background:
              "radial-gradient(70% 50% at 88% 8%, oklch(64% 0.24 25 / 0.28), transparent 70%), oklch(11% 0.012 250 / 0.96)",
            backdropFilter: "blur(28px) saturate(140%)",
          }}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 pt-5">
            <span className="font-[family-name:var(--font-display)] text-[1.25rem] tracking-[-0.02em] leading-none flex items-center gap-2">
              <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-[var(--color-accent)] shadow-[var(--shadow-glow-soft)]" />
              Kage
              <span aria-hidden className="font-[family-name:var(--font-jp)] text-[var(--color-accent)] text-[1rem]">影</span>
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-[var(--color-rule)] hover:bg-[oklch(96%_0.005_80_/_0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Links — large, mincho */}
          <nav aria-label="Mobile primary" className="flex-1 flex flex-col justify-center px-6">
            <ul className="space-y-1">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: duration.base, ease: ease.out, delay: 0.06 + i * 0.06 }}
                >
                  <a
                    href={l.href}
                    onClick={onClose}
                    className="group flex items-center justify-between border-b border-[var(--color-rule)] py-5 font-[family-name:var(--font-display)] text-[2rem] sm:text-[2.5rem] leading-none tracking-[-0.025em] focus-visible:outline-none focus-visible:text-[var(--color-accent)]"
                  >
                    <span className="flex items-center gap-3">
                      <span aria-hidden className="font-[family-name:var(--font-mono)] text-[0.75rem] text-[var(--color-ink-faint)] tracking-[0.05em]">
                        0{i + 1}
                      </span>
                      {l.label}
                    </span>
                    <ArrowRightIcon className="text-[var(--color-ink-faint)] group-hover:text-[var(--color-accent)] transition-colors" />
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Action row */}
            <div className="mt-8 grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => { onCart?.(); onClose?.(); }}
                className="flex flex-col items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-rule)] py-4 hover:border-[var(--color-rule-strong)]"
              >
                <CartIcon className="text-[1.25rem]" />
                <span className="text-[0.75rem] text-[var(--color-ink-muted)]">Cart</span>
              </button>
              <button
                type="button"
                onClick={() => { onFavorites?.(); onClose?.(); }}
                className="flex flex-col items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-rule)] py-4 hover:border-[var(--color-rule-strong)]"
              >
                <HeartIcon className="text-[1.25rem]" />
                <span className="text-[0.75rem] text-[var(--color-ink-muted)]">Favorites</span>
              </button>
              <button
                type="button"
                onClick={() => { onAuth?.(); onClose?.(); }}
                className="flex flex-col items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-rule)] py-4 hover:border-[var(--color-rule-strong)]"
              >
                <UserIcon className="text-[1.25rem]" />
                <span className="text-[0.75rem] text-[var(--color-ink-muted)]">Account</span>
              </button>
            </div>
          </nav>

          {/* Bottom statement */}
          <div className="px-6 pb-8 pt-4 border-t border-[var(--color-rule)]">
            <p className="font-[family-name:var(--font-mono)] text-[0.75rem] tracking-[0.05em] uppercase text-[var(--color-ink-faint)]">
              Open every night · 18:00 — 02:00
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MobileMenu;
