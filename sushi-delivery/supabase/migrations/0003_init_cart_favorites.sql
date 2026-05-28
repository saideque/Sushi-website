-- 0003_init_cart_favorites.sql
-- Per-user cart + favorites. Both are row-per-product for easy upsert.

create table if not exists public.cart_items (
  user_id     uuid not null references public.profiles(id) on delete cascade,
  product_id  uuid not null references public.products(id) on delete cascade,
  quantity    int  not null default 1 check (quantity > 0),
  updated_at  timestamptz not null default now(),
  primary key (user_id, product_id)
);

create index if not exists idx_cart_items_user on public.cart_items (user_id);

drop trigger if exists trg_cart_items_set_updated_at on public.cart_items;
create trigger trg_cart_items_set_updated_at
  before update on public.cart_items
  for each row execute function public.set_updated_at();

create table if not exists public.favorites (
  user_id     uuid not null references public.profiles(id) on delete cascade,
  product_id  uuid not null references public.products(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (user_id, product_id)
);

create index if not exists idx_favorites_user on public.favorites (user_id);
