"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/lib/store/CartContext";
import { useFavorites } from "@/lib/store/FavoritesContext";
import { useAuth } from "@/lib/store/AuthContext";
import { IconButton } from "@/components/ui/IconButton";
import { Button } from "@/components/ui/Button";
import {
  CartIcon,
  HeartIcon,
  UserIcon,
  MenuIcon,
  SearchIcon,
} from "@/components/ui/Icons";
import MobileMenu from "./MobileMenu";
import { cn } from "@/lib/utils/format";

const LINKS = [
  { label: "Menu", href: "#categories" },
  { label: "Popular", href: "#popular" },
  { label: "Offers", href: "#promotions" },
  { label: "How it works", href: "#how-it-works" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { totalQuantity, openCart } = useCart();
  const { count: favCount, openFavorites } = useFavorites();
  const { openAuth, user } = useAuth();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      {/* Skip-to-content link — a11y */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[var(--color-paper-2)] focus:text-[var(--color-ink)] focus:px-3 focus:py-2 focus:rounded-md focus:border focus:border-[var(--color-rule)]"
      >
        Skip to content
      </a>

      <motion.nav
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary"
        className={cn(
          "fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-[70]",
          "flex items-center gap-1.5 sm:gap-2",
          "px-2 py-1.5 sm:px-3 sm:py-2",
          "rounded-[var(--radius-full)]",
          "glass-strong border border-[oklch(96%_0.005_80_/_0.08)]",
          "shadow-[var(--shadow-lift)]",
          "transition-[transform,padding] duration-[var(--dur-base)] ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled && "sm:py-1.5",
        )}
      >
        {/* Wordmark */}
        <a
          href="#"
          className="flex items-center gap-2 pl-2.5 sm:pl-3 pr-2"
          aria-label="Kage — home"
        >
          <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-[var(--color-accent)] shadow-[var(--shadow-glow-soft)]" />
          <span className="font-[family-name:var(--font-display)] text-[1.0625rem] tracking-[-0.02em] leading-none">
            Kage
          </span>
          <span aria-hidden className="font-[family-name:var(--font-jp)] text-[var(--color-accent)] text-[0.9rem] leading-none">影</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-0 px-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="inline-flex items-center px-3 py-2 text-[0.8125rem] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-[var(--dur-fast)] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-paper)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <span aria-hidden className="hidden md:block h-5 w-px bg-[var(--color-rule)]" />

        {/* Icon cluster */}
        <div className="flex items-center gap-0.5">
          <IconButton
            label="Search"
            onClick={() => {}}
            className="hidden sm:inline-flex"
          >
            <SearchIcon />
          </IconButton>
          <IconButton label="Favorites" onClick={openFavorites} badge={favCount > 0 ? favCount : undefined}>
            <HeartIcon />
          </IconButton>
          <IconButton label="Cart" onClick={openCart} badge={totalQuantity > 0 ? totalQuantity : undefined}>
            <CartIcon />
          </IconButton>
          <IconButton
            label={user ? "Account" : "Sign in"}
            onClick={openAuth}
            className="hidden sm:inline-flex"
          >
            <UserIcon />
          </IconButton>
        </div>

        {/* Desktop CTA */}
        <Button
          as="a"
          href="#popular"
          size="sm"
          className="hidden md:inline-flex ml-1"
          rightIcon={<span aria-hidden>→</span>}
        >
          Order
        </Button>

        {/* Mobile menu trigger */}
        <IconButton
          label="Open menu"
          className="md:hidden"
          onClick={() => setMenuOpen(true)}
        >
          <MenuIcon />
        </IconButton>
      </motion.nav>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={LINKS}
        onAuth={openAuth}
        onFavorites={openFavorites}
        onCart={openCart}
      />
    </>
  );
}

export default Navbar;
