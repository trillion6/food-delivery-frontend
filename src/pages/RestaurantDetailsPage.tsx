import { motion, useScroll } from 'framer-motion';
import { RestaurantHero } from '@/components/RestaurantDetails/RestaurantHero';
import { RestaurantInfo } from '@/components/RestaurantDetails/RestaurantInfo';
import { RestaurantActions } from '@/components/RestaurantDetails/RestaurantActions';
import { RestaurantOffers } from '@/components/RestaurantDetails/RestaurantOffers';
import { CategoryTabs } from '@/components/RestaurantDetails/CategoryTabs';
import { FeaturedMenu } from '@/components/RestaurantDetails/FeaturedMenu';
import { MenuSection } from '@/components/RestaurantDetails/MenuSection';
import { ReviewPreview } from '@/components/RestaurantDetails/ReviewPreview';
import { FloatingCart } from '@/components/RestaurantDetails/FloatingCart';
import { RestaurantSkeleton } from '@/components/RestaurantDetails/RestaurantSkeleton';
import { RESTAURANT_DETAILS } from '@/data/restaurantDetailsMockData';
import * as React from 'react';

/**
 * RestaurantDetailsPage — The premium restaurant details experience.
 */
export function RestaurantDetailsPage() {
  const { scrollY } = useScroll();
  const [isLoading, setIsLoading] = React.useState(true);

  // Simulate network loading
  React.useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <RestaurantSkeleton />;
  }

  return (
    <div className="relative min-h-screen bg-background">
      <RestaurantHero coverImage={RESTAURANT_DETAILS.coverImage} scrollY={scrollY} />
      
      <main className="flex flex-col">
        <RestaurantInfo />
        <RestaurantActions />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <RestaurantOffers />
        </motion.div>
        
        <CategoryTabs />
        <FeaturedMenu />
        
        <div className="mt-8 border-t border-border/50 pt-8">
          <MenuSection />
        </div>
        
        <div className="border-t border-border/50">
          <ReviewPreview />
        </div>
      </main>

      <FloatingCart />
    </div>
  );
}
