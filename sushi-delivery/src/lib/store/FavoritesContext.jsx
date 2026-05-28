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

const FavoritesContext = createContext(null);

const STORAGE_KEY = "kage.favorites.v1";

export function FavoritesProvider({ children, user }) {
  const [items, setItems] = useState([]); // ProductSnapshot[]
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const supabaseRef = useRef(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated || !user) return;
    let cancelled = false;
    (async () => {
      const supabase = getSupabaseClient();
      if (!supabase) return;
      supabaseRef.current = supabase;
      try {
        const { data: remote, error } = await supabase
          .from("favorites")
          .select("product_id, products(id, slug, name, jp:name, price_cents, currency, image_url, pieces, category_id)")
          .eq("user_id", user.id);
        if (error) throw error;
        if (cancelled) return;
        const remoteItems = (remote || []).filter((r) => r.products).map((r) => r.products);
        setItems((local) => {
          const map = new Map(local.map((p) => [p.id, p]));
          for (const r of remoteItems) if (!map.has(r.id)) map.set(r.id, r);
          return Array.from(map.values());
        });
      } catch {}
    })();
    return () => { cancelled = true; };
  }, [user, hydrated]);

  const sync = useCallback(async (productId, present) => {
    const supabase = supabaseRef.current;
    if (!supabase || !user) return;
    try {
      if (present) {
        await supabase
          .from("favorites")
          .upsert({ user_id: user.id, product_id: productId }, { onConflict: "user_id,product_id" });
      } else {
        await supabase
          .from("favorites")
          .delete()
          .match({ user_id: user.id, product_id: productId });
      }
    } catch {}
  }, [user]);

  const isFavorite = useCallback(
    (id) => items.some((p) => p.id === id),
    [items],
  );

  const toggle = useCallback((product) => {
    setItems((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      const next = exists ? prev.filter((p) => p.id !== product.id) : [...prev, product];
      sync(product.id, !exists);
      return next;
    });
  }, [sync]);

  const remove = useCallback((productId) => {
    setItems((prev) => prev.filter((p) => p.id !== productId));
    sync(productId, false);
  }, [sync]);

  const clear = useCallback(() => {
    setItems([]);
    const supabase = supabaseRef.current;
    if (supabase && user) {
      supabase.from("favorites").delete().eq("user_id", user.id).then(() => {});
    }
  }, [user]);

  const openFavorites  = useCallback(() => setOpen(true), []);
  const closeFavorites = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      hydrated,
      open,
      isFavorite,
      toggle,
      remove,
      clear,
      openFavorites,
      closeFavorites,
    }),
    [items, hydrated, open, isFavorite, toggle, remove, clear, openFavorites, closeFavorites],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
