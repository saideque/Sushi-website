"use client";

import { useCallback, useState } from "react";
import { AuthProvider } from "@/lib/store/AuthContext";
import { CartProvider } from "@/lib/store/CartContext";
import { FavoritesProvider } from "@/lib/store/FavoritesContext";

/**
 * Composition root for client-side providers. Order matters:
 * Auth wraps Cart + Favorites so they can react to user changes.
 *
 * We lift `user` into local state so the inner providers can subscribe
 * to it without re-creating the Supabase client.
 */
export default function Providers({ children }) {
  const [user, setUser] = useState(null);
  const onUserChange = useCallback((u) => setUser(u), []);

  return (
    <AuthProvider onUserChange={onUserChange}>
      <FavoritesProvider user={user}>
        <CartProvider user={user}>
          {children}
        </CartProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}
