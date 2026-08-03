import { motion } from 'framer-motion';
import { TopNavigation } from '@/components/Home/TopNavigation/TopNavigation';
import { BottomNavigation } from '@/components/Home/BottomNavigation/BottomNavigation';
import { HeroSection } from '@/components/Home/Hero/HeroSection';
import { PremiumSearchBar } from '@/components/Home/Search/PremiumSearchBar';
import { PromoSlider } from '@/components/Home/Banner/PromoSlider';
import { CategoryRow } from '@/components/Home/Categories/CategoryRow';
import { TrendingCarousel } from '@/components/Home/TrendingFoods/TrendingCarousel';
import { PopularGrid } from '@/components/Home/PopularNearYou/PopularGrid';
import { RecommendedSection } from '@/components/Home/Recommended/RecommendedSection';
import { OfferCardsSection } from '@/components/Home/SpecialOffers/OfferCard';
import { SectionHeader } from '@/components/Home/SectionHeader/SectionHeader';
import * as React from 'react';

/**
 * HomePage — The premium entry point after onboarding.
 * Features complex scroll animations and a luxurious layout.
 */
export function HomePage() {
  React.useEffect(() => {
    // Scroll to top when loading the page
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-background pb-20">
      <TopNavigation />

      <main className="flex flex-col gap-6 sm:gap-8">
        {/* Hero & Search are visually connected */}
        <section>
          <HeroSection />
          <PremiumSearchBar />
        </section>

        {/* Promo Slider */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <PromoSlider />
        </motion.section>

        {/* Categories */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <CategoryRow />
        </motion.section>

        {/* Special Offers */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <SectionHeader title="Special Offers for You" />
          <OfferCardsSection />
        </motion.section>

        {/* Trending Foods */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <SectionHeader title="Trending This Week" actionText="See all" />
          <TrendingCarousel />
        </motion.section>

        {/* Recommended */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <SectionHeader title="Curated Collections" />
          <RecommendedSection />
        </motion.section>

        {/* Popular Near You */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <SectionHeader title="Popular Near You" actionText="Filters" />
          <PopularGrid />
        </motion.section>
      </main>

      <BottomNavigation />
    </div>
  );
}
