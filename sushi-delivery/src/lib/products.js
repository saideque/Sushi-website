import { PRODUCTS as MOCK_PRODUCTS, PROMOTIONS as MOCK_PROMOTIONS } from "@/lib/data/mockProducts";
import { CATEGORIES as MOCK_CATEGORIES } from "@/lib/data/categories";
import { getServerSupabase, isSupabaseConfiguredServer } from "@/lib/supabase/server";

/**
 * Server-side data helpers.
 *
 * Each function:
 *  1. Tries Supabase if configured.
 *  2. Falls back to mock seeds if Supabase is unreachable, the table is empty,
 *     or env vars are missing — so the landing always renders something.
 */

export async function getCategories() {
  if (!isSupabaseConfiguredServer()) return MOCK_CATEGORIES;
  const supabase = getServerSupabase();
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("position", { ascending: true });
    if (error || !data || data.length === 0) return MOCK_CATEGORIES;
    return data;
  } catch {
    return MOCK_CATEGORIES;
  }
}

export async function getProducts() {
  if (!isSupabaseConfiguredServer()) return MOCK_PRODUCTS;
  const supabase = getServerSupabase();
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_available", true)
      .order("is_popular", { ascending: false })
      .limit(40);
    if (error || !data || data.length === 0) return MOCK_PRODUCTS;
    return data;
  } catch {
    return MOCK_PRODUCTS;
  }
}

export async function getActivePromotion() {
  if (!isSupabaseConfiguredServer()) return MOCK_PROMOTIONS[0];
  const supabase = getServerSupabase();
  try {
    const { data, error } = await supabase
      .from("promotions")
      .select("*")
      .eq("is_active", true)
      .order("position", { ascending: true })
      .limit(1);
    if (error || !data || data.length === 0) return MOCK_PROMOTIONS[0];
    return data[0];
  } catch {
    return MOCK_PROMOTIONS[0];
  }
}
