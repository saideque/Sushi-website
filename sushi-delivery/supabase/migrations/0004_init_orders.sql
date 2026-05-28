-- 0004_init_orders.sql
-- Orders + order items with snapshotted price/name so history survives product edits.

create table if not exists public.orders (
  id                uuid primary key default uuid_generate_v4(),
  user_id           uuid not null references public.profiles(id) on delete cascade,
  status            text not null default 'pending'
                    check (status in ('pending', 'confirmed', 'preparing', 'dispatched', 'delivered', 'cancelled')),
  subtotal_cents    int  not null default 0 check (subtotal_cents >= 0),
  delivery_cents    int  not null default 0 check (delivery_cents >= 0),
  total_cents       int  not null default 0 check (total_cents >= 0),
  currency          text not null default 'USD',
  delivery_address  text,
  notes             text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists idx_orders_user_created on public.orders (user_id, created_at desc);

drop trigger if exists trg_orders_set_updated_at on public.orders;
create trigger trg_orders_set_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

create table if not exists public.order_items (
  id                      uuid primary key default uuid_generate_v4(),
  order_id                uuid not null references public.orders(id) on delete cascade,
  product_id              uuid references public.products(id) on delete set null,
  name_snapshot           text not null,
  price_cents_snapshot    int  not null check (price_cents_snapshot >= 0),
  quantity                int  not null check (quantity > 0)
);

create index if not exists idx_order_items_order on public.order_items (order_id);
