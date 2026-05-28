-- 0001_init_catalog.sql
-- Public catalog: categories, products, promotions.
-- All three are publicly readable. Writes happen via service-role only.

create extension if not exists "uuid-ossp";

-- ─── categories ─────────────────────────────────────────────────────
create table if not exists public.categories (
  id           uuid primary key default uuid_generate_v4(),
  slug         text not null unique,
  name         text not null,
  jp           text,
  description  text,
  position     int  not null default 0,
  image_url    text,
  accent       text,
  count        int  not null default 0,
  created_at   timestamptz not null default now()
);

create index if not exists idx_categories_position on public.categories (position);

-- ─── products ───────────────────────────────────────────────────────
create table if not exists public.products (
  id            uuid primary key default uuid_generate_v4(),
  slug          text not null unique,
  name          text not null,
  jp            text,
  description   text,
  price_cents   int  not null check (price_cents >= 0),
  currency      text not null default 'USD',
  category_id   uuid references public.categories(id) on delete set null,
  image_url     text,
  pieces        int  not null default 1 check (pieces >= 1),
  is_popular    boolean not null default false,
  is_available  boolean not null default true,
  tags          text[] not null default '{}',
  badge         text,
  created_at    timestamptz not null default now()
);

create index if not exists idx_products_category   on public.products (category_id);
create index if not exists idx_products_popular    on public.products (is_popular) where is_popular = true;
create index if not exists idx_products_available  on public.products (is_available) where is_available = true;

-- ─── promotions ─────────────────────────────────────────────────────
create table if not exists public.promotions (
  id          uuid primary key default uuid_generate_v4(),
  slug        text not null unique,
  title       text not null,
  subtitle    text,
  image_url   text,
  cta_label   text,
  cta_href    text,
  starts_at   timestamptz,
  ends_at     timestamptz,
  is_active   boolean not null default true,
  position    int  not null default 0,
  created_at  timestamptz not null default now()
);

create index if not exists idx_promotions_active on public.promotions (is_active, position) where is_active = true;
