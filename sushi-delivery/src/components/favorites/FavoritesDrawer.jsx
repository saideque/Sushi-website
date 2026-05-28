"use client";

import { Drawer } from "@/components/ui/Drawer";
import { useFavorites } from "@/lib/store/FavoritesContext";
import { useCart } from "@/lib/store/CartContext";
import { IconButton } from "@/components/ui/IconButton";
import { Button } from "@/components/ui/Button";
import { CloseIcon, HeartIcon, PlusIcon } from "@/components/ui/Icons";
import { formatPrice } from "@/lib/utils/format";
import { AnimatePresence, motion } from "framer-motion";

export function FavoritesDrawer() {
  const { open, closeFavorites, items, remove, clear } = useFavorites();
  const { addItem, openCart } = useCart();

  return (
    <Drawer open={open} onClose={closeFavorites} ariaLabel="Favorites">
      <header className="flex items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-rule)]">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-[1.5rem] tracking-[var(--tracking-tight)] leading-none">
            Favorites
          </h2>
          <p className="mt-1 font-[family-name:var(--font-mono)] text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--color-ink-faint)]">
            {items.length} item{items.length === 1 ? "" : "s"}
          </p>
        </div>
        <IconButton label="Close favorites" onClick={closeFavorites}>
          <CloseIcon />
        </IconButton>
      </header>

      {items.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-8 py-16">
          <div
            aria-hidden
            className="h-16 w-16 rounded-full grid place-items-center mb-4"
            style={{
              background: "radial-gradient(circle, oklch(64% 0.24 25 / 0.18) 0%, transparent 70%)",
            }}
          >
            <HeartIcon className="text-[1.5rem] text-[var(--color-accent)]" />
          </div>
          <h3 className="font-[family-name:var(--font-display)] text-[1.5rem] tracking-[var(--tracking-tight)] leading-none">
            Save what you love
          </h3>
          <p className="mt-3 text-[0.875rem] text-[var(--color-ink-muted)] max-w-[26ch]">
            Tap the heart on any item. We'll keep it here for next time.
          </p>
        </div>
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
            <AnimatePresence initial={false}>
              {items.map((p) => (
                <motion.li
                  key={p.id}
                  layout
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-3"
                >
                  <div
                    aria-hidden
                    className="flex-shrink-0 h-14 w-14 rounded-[var(--radius-sm)] grid place-items-center"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 30%, oklch(22% 0.018 250) 0%, oklch(13% 0.012 250) 70%)",
                      boxShadow: "inset 0 0 0 1px oklch(96% 0.005 80 / 0.05)",
                    }}
                  >
                    <span className="font-[family-name:var(--font-jp)] text-[var(--color-accent)] text-[1.25rem]">
                      {p.jp || p.name?.[0]}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[0.9375rem] truncate">{p.name}</p>
                    <p className="text-[0.75rem] font-[family-name:var(--font-mono)] text-[var(--color-ink-faint)] tabular-nums">
                      {formatPrice(p.price_cents, p.currency)}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={`Add ${p.name} to cart`}
                    onClick={() => addItem(p, 1)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-paper-3)] border border-[var(--color-rule)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-[var(--color-paper)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors"
                  >
                    <PlusIcon />
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${p.name} from favorites`}
                    onClick={() => remove(p.id)}
                    className="inline-flex h-9 w-9 items-center justify-center text-[var(--color-ink-faint)] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:text-[var(--color-accent)]"
                  >
                    <CloseIcon />
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <footer className="border-t border-[var(--color-rule)] bg-[oklch(13%_0.014_250_/_0.85)] px-5 py-5 space-y-3">
            <Button
              size="lg"
              className="w-full"
              onClick={() => {
                items.forEach((p) => addItem(p, 1));
                closeFavorites();
                openCart();
              }}
            >
              Add all to cart
            </Button>
            <button
              type="button"
              onClick={clear}
              className="w-full text-[0.75rem] font-[family-name:var(--font-mono)] uppercase tracking-[0.08em] text-[var(--color-ink-faint)] hover:text-[var(--color-accent)]"
            >
              Clear favorites
            </button>
          </footer>
        </>
      )}
    </Drawer>
  );
}

export default FavoritesDrawer;
