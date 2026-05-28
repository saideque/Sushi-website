/**
 * Mock category seed. Mirrors the shape of the Supabase `categories` table.
 * Replaced at runtime by `lib/products.js` when Supabase env vars are present.
 */

export const CATEGORIES = [
  {
    id: "cat-nigiri",
    slug: "nigiri",
    name: "Nigiri",
    jp: "握り",
    description: "Two grains of warm rice, one slice of fish.",
    count: 0,
    accent: "var(--color-accent)",
    position: 1,
  },
  {
    id: "cat-maki",
    slug: "maki",
    name: "Maki",
    jp: "巻",
    description: "Rolled and cut. The classics, sharp and clean.",
    count: 0,
    accent: "var(--color-accent-hot)",
    position: 2,
  },
  {
    id: "cat-sashimi",
    slug: "sashimi",
    name: "Sashimi",
    jp: "刺身",
    description: "Knife and fish. Nothing in the way.",
    count: 0,
    accent: "var(--color-accent)",
    position: 3,
  },
  {
    id: "cat-temaki",
    slug: "temaki",
    name: "Temaki",
    jp: "手巻",
    description: "Hand-rolled cones. Eat within ninety seconds.",
    count: 0,
    accent: "var(--color-cyber)",
    position: 4,
  },
  {
    id: "cat-sets",
    slug: "sets",
    name: "Sets",
    jp: "盛り合わせ",
    description: "Curated platters for the indecisive.",
    count: 0,
    accent: "var(--color-accent-hot)",
    position: 5,
  },
  {
    id: "cat-sake",
    slug: "sake",
    name: "Sake",
    jp: "酒",
    description: "Cold, dry, and selected for the food.",
    count: 0,
    accent: "var(--color-cyber)",
    position: 6,
  },
];

export default CATEGORIES;
