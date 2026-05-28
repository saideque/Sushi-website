"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils/format";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { ease, duration } from "@/lib/utils/motionPresets";

/**
 * Modal — centered dialog. Used by AuthModal.
 */
export function Modal({
  open,
  onClose,
  ariaLabel,
  size = "md",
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

  const widths = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.base, ease: ease.out }}
            onClick={onClose}
            aria-hidden
            className="fixed inset-0 z-[90] bg-[oklch(0%_0_0_/_0.7)] backdrop-blur-sm"
          />
          <div className="fixed inset-0 z-[91] flex items-end sm:items-center justify-center p-4 pointer-events-none">
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={ariaLabel}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: duration.base, ease: ease.out }}
              className={cn(
                "pointer-events-auto w-full rounded-[var(--radius-lg)]",
                "glass-strong border border-[oklch(96%_0.005_80_/_0.08)]",
                "shadow-[var(--shadow-lift)]",
                widths[size],
                className,
              )}
            >
              {children}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

export default Modal;
