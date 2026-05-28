"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils/format";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { ease, duration } from "@/lib/utils/motionPresets";

/**
 * Drawer — right- or left-anchored sheet. Used by CartDrawer + FavoritesDrawer.
 * Closes on Escape, on backdrop click, traps initial focus to first heading.
 */
export function Drawer({
  open,
  onClose,
  side = "right",
  width = "min(420px, 100vw)",
  ariaLabel,
  children,
  className,
}) {
  useLockBodyScroll(open);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement;
    panelRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  const slideFrom = side === "right" ? { x: "100%" } : { x: "-100%" };
  const slideTo = { x: 0 };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.base, ease: ease.out }}
            onClick={onClose}
            aria-hidden
            className="fixed inset-0 z-[80] bg-[oklch(0%_0_0_/_0.65)] backdrop-blur-sm"
          />
          <motion.aside
            key="drawer-panel"
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            initial={slideFrom}
            animate={slideTo}
            exit={slideFrom}
            transition={{ duration: duration.base, ease: ease.out }}
            className={cn(
              "fixed top-0 bottom-0 z-[81] flex flex-col",
              "glass-strong border-l border-[oklch(96%_0.005_80_/_0.08)]",
              side === "right" ? "right-0" : "left-0 border-l-0 border-r border-[oklch(96%_0.005_80_/_0.08)]",
              className,
            )}
            style={{ width }}
          >
            {children}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default Drawer;
