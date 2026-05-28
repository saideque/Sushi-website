"use client";

import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { useCart } from "@/lib/store/CartContext";
import { CloseIcon, PlusIcon, MinusIcon, ArrowRightIcon, CartIcon } from "@/components/ui/Icons";
import { formatPrice } from "@/lib/utils/format";
import { motion, AnimatePresence } from "framer-motion";

export function CartDrawer() {
  const { open, closeCart, items, setQuantity, removeItem, subtotalCents, clear } = useCart();

  return (
    <Drawer open={open} onClose={closeCart} ariaLabel="Cart">
      <DrawerHeader title="Cart" subtitle={`${items.length} item${items.length === 1 ? "" : "s"}`} onClose={closeCart} />

      {items.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
            <AnimatePresence initial={false}>
              {items.map(({ product, quantity }) => (
                <motion.li
                  key={product.id}
                  layout
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-3"
                >
                  {/* Thumb */}
                  <div
                    aria-hidden
                    className="flex-shrink-0 h-16 w-16 rounded-[var(--radius-sm)] grid place-items-center"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 30%, oklch(22% 0.018 250) 0%, oklch(13% 0.012 250) 70%)",
                      boxShadow: "inset 0 0 0 1px oklch(96% 0.005 80 / 0.05)",
                    }}
                  >
                    <span className="font-[family-name:var(--font-jp)] text-[var(--color-accent)] text-[1.5rem] leading-none">
                      {product.jp || product.name?.[0]}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[0.9375rem] truncate">{product.name}</p>
                        <p className="text-[0.75rem] text-[var(--color-ink-faint)]">
                          {formatPrice(product.price_cents, product.currency)}
                          {product.pieces > 1 ? ` · ${product.pieces} pcs` : ""}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => removeItem(product.id)}
                        className="text-[var(--color-ink-faint)] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:text-[var(--color-accent)]"
                      >
                        <CloseIcon />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full border border-[var(--color-rule)] overflow-hidden">
                        <button
                          type="button"
                          aria-label={`Decrease ${product.name} quantity`}
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          className="h-8 w-8 inline-flex items-center justify-center text-[var(--color-ink-muted)] hover:bg-[oklch(96%_0.005_80_/_0.06)] focus-visible:outline-none focus-visible:bg-[oklch(96%_0.005_80_/_0.08)]"
                        >
                          <MinusIcon />
                        </button>
                        <span className="px-3 text-[0.8125rem] tabular-nums font-[family-name:var(--font-mono)] min-w-[2ch] text-center">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${product.name} quantity`}
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          className="h-8 w-8 inline-flex items-center justify-center text-[var(--color-ink-muted)] hover:bg-[oklch(96%_0.005_80_/_0.06)] focus-visible:outline-none focus-visible:bg-[oklch(96%_0.005_80_/_0.08)]"
                        >
                          <PlusIcon />
                        </button>
                      </div>
                      <p className="font-[family-name:var(--font-mono)] text-[0.875rem] tabular-nums">
                        {formatPrice(product.price_cents * quantity, product.currency)}
                      </p>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <DrawerFooter>
            <div className="flex items-baseline justify-between mb-4">
              <span className="font-[family-name:var(--font-mono)] text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--color-ink-faint)]">
                Subtotal
              </span>
              <span className="font-[family-name:var(--font-display)] text-[1.5rem] tabular-nums">
                {formatPrice(subtotalCents)}
              </span>
            </div>
            <p className="text-[0.75rem] text-[var(--color-ink-faint)] mb-4">
              Delivery and taxes calculated at checkout.
            </p>
            <Button size="lg" rightIcon={<ArrowRightIcon />} className="w-full">
              Checkout
            </Button>
            <button
              type="button"
              onClick={clear}
              className="mt-3 w-full text-[0.75rem] font-[family-name:var(--font-mono)] uppercase tracking-[0.08em] text-[var(--color-ink-faint)] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:text-[var(--color-accent)]"
            >
              Empty cart
            </button>
          </DrawerFooter>
        </>
      )}
    </Drawer>
  );
}

function DrawerHeader({ title, subtitle, onClose }) {
  return (
    <header className="flex items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-rule)]">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-[1.5rem] tracking-[var(--tracking-tight)] leading-none">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 font-[family-name:var(--font-mono)] text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--color-ink-faint)]">
            {subtitle}
          </p>
        )}
      </div>
      <IconButton label="Close" onClick={onClose}>
        <CloseIcon />
      </IconButton>
    </header>
  );
}

function DrawerFooter({ children }) {
  return (
    <footer className="border-t border-[var(--color-rule)] bg-[oklch(13%_0.014_250_/_0.85)] px-5 py-5">
      {children}
    </footer>
  );
}

function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-8 py-16">
      <div
        aria-hidden
        className="h-16 w-16 rounded-full grid place-items-center mb-4"
        style={{
          background: "radial-gradient(circle, oklch(64% 0.24 25 / 0.18) 0%, transparent 70%)",
        }}
      >
        <CartIcon className="text-[1.5rem] text-[var(--color-accent)]" />
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-[1.5rem] tracking-[var(--tracking-tight)] leading-none">
        Empty cart
      </h3>
      <p className="mt-3 text-[0.875rem] text-[var(--color-ink-muted)] max-w-[26ch]">
        Add something from tonight's menu and it'll show up here.
      </p>
    </div>
  );
}

export default CartDrawer;
