import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import CategoriesSection from "@/components/sections/CategoriesSection";
import PopularSection from "@/components/sections/PopularSection";
import PromotionsSection from "@/components/sections/PromotionsSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CtaSection from "@/components/sections/CtaSection";
import CartDrawer from "@/components/cart/CartDrawer";
import FavoritesDrawer from "@/components/favorites/FavoritesDrawer";
import AuthModal from "@/components/auth/AuthModal";
import { getCategories, getProducts, getActivePromotion } from "@/lib/products";

export default async function HomePage() {
  const [categories, products, promotion] = await Promise.all([
    getCategories(),
    getProducts(),
    getActivePromotion(),
  ]);

  const countsByCategory = products.reduce((acc, p) => {
    acc[p.category_id] = (acc[p.category_id] || 0) + 1;
    return acc;
  }, {});

  const categoriesWithCounts = categories.map((c) => ({
    ...c,
    count: countsByCategory[c.id] ?? 0,
  }));

  return (
    <>
      <Navbar />

      <main id="main">
        <HeroSection />
        <CategoriesSection categories={categoriesWithCounts} />
        <PopularSection products={products} />
        <PromotionsSection promotion={promotion} />
        <HowItWorksSection />
        <TestimonialsSection />
        <CtaSection />
      </main>

      <Footer />

      {/* Overlay surfaces — mounted once, controlled by their contexts */}
      <CartDrawer />
      <FavoritesDrawer />
      <AuthModal />
    </>
  );
}
