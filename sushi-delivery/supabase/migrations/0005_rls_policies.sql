-- 0005_rls_policies.sql
-- Row-level security for every user-touching table.
-- Catalog tables (categories / products / promotions) get public read.
-- Per-user tables (profiles / favorites / cart_items / orders / order_items) get
-- strict (auth.uid() = user_id) policies.

-- ─── Enable RLS ─────────────────────────────────────────────────────
alter table public.categories     enable row level security;
alter table public.products       enable row level security;
alter table public.promotions     enable row level security;
alter table public.profiles       enable row level security;
alter table public.favorites      enable row level security;
alter table public.cart_items     enable row level security;
alter table public.orders         enable row level security;
alter table public.order_items    enable row level security;

-- ─── Catalog: public read ───────────────────────────────────────────
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read"
  on public.categories
  for select
  to anon, authenticated
  using (true);

drop policy if exists "products_public_read" on public.products;
create policy "products_public_read"
  on public.products
  for select
  to anon, authenticated
  using (is_available = true);

drop policy if exists "promotions_public_read" on public.promotions;
create policy "promotions_public_read"
  on public.promotions
  for select
  to anon, authenticated
  using (is_active = true);

-- ─── Profiles: user reads + updates own row ─────────────────────────
drop policy if exists "profiles_self_select" on public.profiles;
create policy "profiles_self_select"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "profiles_self_update" on public.profiles;
create policy "profiles_self_update"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Insert is handled by the on_auth_user_created trigger.

-- ─── Favorites ──────────────────────────────────────────────────────
drop policy if exists "favorites_self_select" on public.favorites;
create policy "favorites_self_select"
  on public.favorites
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "favorites_self_insert" on public.favorites;
create policy "favorites_self_insert"
  on public.favorites
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "favorites_self_delete" on public.favorites;
create policy "favorites_self_delete"
  on public.favorites
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- ─── Cart items ─────────────────────────────────────────────────────
drop policy if exists "cart_items_self_select" on public.cart_items;
create policy "cart_items_self_select"
  on public.cart_items
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "cart_items_self_insert" on public.cart_items;
create policy "cart_items_self_insert"
  on public.cart_items
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "cart_items_self_update" on public.cart_items;
create policy "cart_items_self_update"
  on public.cart_items
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "cart_items_self_delete" on public.cart_items;
create policy "cart_items_self_delete"
  on public.cart_items
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- ─── Orders ─────────────────────────────────────────────────────────
drop policy if exists "orders_self_select" on public.orders;
create policy "orders_self_select"
  on public.orders
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "orders_self_insert" on public.orders;
create policy "orders_self_insert"
  on public.orders
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "orders_self_update" on public.orders;
create policy "orders_self_update"
  on public.orders
  for update
  to authenticated
  using ((select auth.uid()) = user_id and status in ('pending', 'confirmed'))
  with check ((select auth.uid()) = user_id);

-- ─── Order items — joined through orders for ownership check ────────
drop policy if exists "order_items_self_select" on public.order_items;
create policy "order_items_self_select"
  on public.order_items
  for select
  to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = (select auth.uid())
    )
  );

drop policy if exists "order_items_self_insert" on public.order_items;
create policy "order_items_self_insert"
  on public.order_items
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = (select auth.uid())
    )
  );
