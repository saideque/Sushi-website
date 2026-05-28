-- 0006_advisor_fixes.sql
-- Resolves advisor warnings:
--   · function_search_path_mutable          (set_updated_at)
--   · {anon|authenticated}_security_definer  (handle_new_user) → revoke EXECUTE
--   · unindexed_foreign_keys                  (3 product_id FKs)

-- Lock down search_path on the trigger helper.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- handle_new_user is invoked only by the auth.users insert trigger as the
-- postgres role. Revoke direct REST/RPC access from public users.
revoke execute on function public.handle_new_user() from public;
revoke execute on function public.handle_new_user() from anon, authenticated;

-- Cover unindexed foreign keys called out by the performance advisor.
create index if not exists idx_cart_items_product   on public.cart_items   (product_id);
create index if not exists idx_favorites_product    on public.favorites    (product_id);
create index if not exists idx_order_items_product  on public.order_items  (product_id);
