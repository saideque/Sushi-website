"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { getSupabaseClient } from "@/lib/supabase/client";

const CartContext = createContext(null);

const STORAGE_KEY = "kage.cart.v1";

/**
 * CartProvider
 * - Stores items as { product: ProductSnapshot, quantity: number }[]
 * - Persists to localStorage immediately (anonymous users)
 * - On sign-in, merges local cart with remote `cart_items` and starts upserting on change
 * - `openCart` / `closeCart` controls the cart drawer
 */
export function CartProvider({ children, user }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const supabaseRef = useRef(null);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
  }, [items, hydrated]);

  // Sync with Supabase on sign-in
  useEffect(() => {
    if (!hydrated || !user) return;
    let cancelled = false;
    (async () => {
      const supabase = getSupabaseClient();
      if (!supabase) return;
      supabaseRef.current = supabase;
      try {
        const { data: remote, error } = await supabase
          .from("cart_items")
          .select("product_id, quantity, products(id, slug, name, price_cents, currency, image_url, pieces, category_id)")
          .eq("user_id", user.id);
        if (error) throw error;
        if (cancelled) return;
        const remoteItems = (remote || [])
          .filter((r) => r.products)
          .map((r) => ({ product: r.products, quantity: r.quantity }));
        // Merge: union by product.id, sum quantities
        setItems((local) => {
          const map = new Map();
          for (const li of local) map.set(li.product.id, { ...li });
          for (const ri of remoteItems) {
            const existing = map.get(ri.product.id);
            if (existing) existing.quantity = Math.max(existing.quantity, ri.quantity);
            else map.set(ri.product.id, ri);
          }
          return Array.from(map.values());
        });
      } catch {
        // Silent — Supabase may not be configured yet
      }
    })();
    return () => { cancelled = true; };
  }, [user, hydrated]);

  // Upsert / delete on change when signed in
  const upsertItem = useCallback(async (productId, quantity) => {
    const supabase = supabaseRef.current;
    if (!supabase || !user) return;
    try {
      if (quantity <= 0) {
        await supabase.from("cart_items").delete().match({ user_id: user.id, product_id: productId });
      } else {
        await supabase
          .from("cart_items")
          .upsert(
            { user_id: user.id, product_id: productId, quantity },
            { onConflict: "user_id,product_id" },
          );
      }
    } catch {}
  }, [user]);

  const addItem = useCallback((product, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id);
      const next = [...prev];
      if (idx >= 0) {
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
      } else {
        next.push({ product, quantity: qty });
      }
      const target = next.find((i) => i.product.id === product.id);
      if (target) upsertItem(product.id, target.quantity);
      return next;
    });
  }, [upsertItem]);

  const setQuantity = useCallback((productId, quantity) => {
    setItems((prev) => {
      if (quantity <= 0) {
        upsertItem(productId, 0);
        return prev.filter((i) => i.product.id !== productId);
      }
      const next = prev.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i,
      );
      upsertItem(productId, quantity);
      return next;
    });
  }, [upsertItem]);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
    upsertItem(productId, 0);
  }, [upsertItem]);

  const clear = useCallback(() => {
    setItems([]);
    const supabase = supabaseRef.current;
    if (supabase && user) {
      supabase.from("cart_items").delete().eq("user_id", user.id).then(() => {});
    }
  }, [user]);

  const openCart  = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const value = useMemo(() => {
    const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotalCents = items.reduce(
      (sum, i) => sum + i.product.price_cents * i.quantity,
      0,
    );
    return {
      items,
      hydrated,
      open,
      totalQuantity,
      subtotalCents,
      addItem,
      removeItem,
      setQuantity,
      clear,
      openCart,
      closeCart,
    };
  }, [items, hydrated, open, addItem, removeItem, setQuantity, clear, openCart, closeCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
