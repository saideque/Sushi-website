# Kage — late-night sushi, delivered.

A cinematic Tokyo-midnight sushi delivery experience.
Premium dark UI, glassmorphism, neon-red accents, Japanese mincho typography,
and a Spline 3D hero — built on Next.js 16, Tailwind v4, Framer Motion, and Supabase.

```
Hallmark · genre: atmospheric · macrostructure: Marquee Hero · theme: custom
nav: N5 floating pill · footer: Ft5 statement
```

---

## Stack

- **Next.js 16** (App Router, React 19, React Compiler)
- **Tailwind CSS v4** (`@theme inline` token bridge over OKLCH custom properties)
- **Framer Motion** for orchestrated reveals and drawers
- **@splinetool/react-spline** for the optional 3D hero scene
- **Supabase** — Postgres + Auth, with full RLS on every user-touching table

The design system is portable: a `tokens.css` at the project root contains
every colour, font, motion, spacing, and radius token. Drop it into any
project to inherit the system.

---

## Getting started

```bash
# 1. Install deps
npm install

# 2. Copy the env template and fill in your values
cp .env.local.example .env.local
# (the file already exists with the values provisioned during setup)

# 3. Run the dev server
npm run dev
```

Open `http://localhost:3000` — the page renders even without env vars
(mock seed data lives in `src/lib/data/`).

### Environment variables

| Variable                          | Required | Notes                                                      |
| --------------------------------- | -------- | ---------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`        | yes      | Your project URL (`https://<ref>.supabase.co`).           |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`   | yes      | Publishable / anon key. Safe to expose to the browser.    |
| `NEXT_PUBLIC_SPLINE_SCENE_URL`    | no       | `.splinecode` URL — defaults to a public placeholder.     |

---

## Project layout

```
sushi-delivery/
├─ src/
│  ├─ app/                   Routing root (App Router)
│  │  ├─ layout.js           Fonts + providers + metadata
│  │  ├─ page.js             Landing composition
│  │  ├─ globals.css         Token system + Hallmark stamp
│  │  └─ providers.jsx       Cart / Favorites / Auth providers
│  ├─ components/
│  │  ├─ layout/             Navbar, MobileMenu, Footer
│  │  ├─ sections/           Hero / Categories / Popular / Promotions / How / Testimonials / CTA
│  │  ├─ ui/                 Button, IconButton, Badge, GlassCard, Drawer, Modal,
│  │  │                      ProductCard, CategoryCard, Icons
│  │  ├─ cart/               CartDrawer (+ items)
│  │  ├─ favorites/          FavoritesDrawer
│  │  ├─ auth/               AuthModal
│  │  ├─ three-d/Hero3D.jsx  Spline wrapper + CSS-art fallback
│  │  └─ motion/             FadeIn, ScrollReveal (Framer wrappers)
│  ├─ lib/
│  │  ├─ supabase/           Browser and server clients
│  │  ├─ store/              Cart / Favorites / Auth contexts
│  │  ├─ data/               Mock seed (works without Supabase)
│  │  ├─ utils/              format(), cn(), motion presets
│  │  └─ products.js         Server-side data helpers w/ mock fallback
│  └─ hooks/                 useReducedMotion, useLockBodyScroll
├─ supabase/migrations/      0001-0006 — applied to the live project
├─ tokens.css                Portable design-system export
├─ .env.local.example
└─ next.config.mjs
```

---

## Supabase schema

Eight tables, RLS enabled on every one, with public read on the catalog
and per-user policies on everything else.

| Table         | Purpose                                                   | Read         | Write           |
| ------------- | --------------------------------------------------------- | ------------ | --------------- |
| `categories`  | Sushi categories (Nigiri, Maki, …)                       | public       | service-role    |
| `products`    | Menu items (`is_available = true` filter)                | public       | service-role    |
| `promotions`  | Active offers                                             | public       | service-role    |
| `profiles`    | Extends `auth.users`, auto-created via trigger            | self         | self            |
| `favorites`   | `(user_id, product_id)` saved items                       | self         | self            |
| `cart_items`  | `(user_id, product_id)` cart, persisted per user          | self         | self            |
| `orders`      | Order header (status enum)                                | self         | self (limited)  |
| `order_items` | Snapshotted line items                                    | via order    | via order       |

Run any migration manually with the Supabase CLI:

```bash
supabase db reset                  # if you have a local stack
# or, against the remote project:
supabase db push --linked
```

---

## Deploy to Vercel

```bash
# Link the project (first time)
vercel link

# Push env vars from .env.local to all environments
vercel env pull   # pull-down sanity check
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add NEXT_PUBLIC_SPLINE_SCENE_URL

# Deploy
vercel        # preview
vercel --prod # production
```

The `next.config.mjs` already includes the required `images.remotePatterns`
for Supabase Storage, Unsplash, and Spline, plus
`optimizePackageImports` for `framer-motion` and `@supabase/supabase-js`.

---

## Design system

- **Palette** — paper bands `oklch(11% .012 250)` → `oklch(26% .020 250)`,
  warm bone ink `oklch(96% .005 80)`, neon-red accent `oklch(64% .24 25)` with
  hot/deep/soft variants, sparing cyber-cyan secondary `oklch(82% .10 200)`.
- **Display face** — Zen Old Mincho (`next/font/google`)
- **Body face** — Inter
- **Mono face** — JetBrains Mono (eyebrows, micro-labels, prices)
- **Motion** — three named easings + three named durations, all in `tokens.css`.
  Animates only `transform` and `opacity`. `prefers-reduced-motion: reduce`
  collapses spatial motion to a 150 ms opacity crossfade.

See [`tokens.css`](./tokens.css) for the full system.

---

## Accessibility & performance

- Mobile-first; verified at 320 / 375 / 414 / 768 / 1024 / 1440 px
- `overflow-x: clip` on `html` and `body` (no `hidden`)
- Every interactive element has 8 states: default · hover · `:focus-visible` ·
  `:active` · disabled · loading · error · success
- Skip-to-content link, named ARIA on every dialog, Escape closes drawers/modal
- `prefers-reduced-motion` honoured throughout
- Spline scene lazy-loaded with IntersectionObserver and skipped on mobile / reduced motion
- All clickable text is single-line (Hallmark gate 59)

---

## Hallmark routing reference

| Axis              | Pick                                                            |
| ----------------- | --------------------------------------------------------------- |
| Genre             | atmospheric                                                     |
| Macrostructure    | Marquee Hero                                                    |
| Theme             | custom — paper dark · display mincho-serif · accent warm-red    |
| Nav archetype     | N5 — floating pill                                              |
| Footer archetype  | Ft5 — statement                                                 |
| Enrichment        | Spline 3D hero · Tier-A pure CSS scene fallback · CSS plate art |

Pre-emit self-critique: **P5 H5 E5 S5 R5 V5** (Philosophy · Hierarchy ·
Execution · Specificity · Restraint · Variety).
