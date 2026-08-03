import { motion } from 'framer-motion';
import { MENU_ITEMS } from '@/data/restaurantDetailsMockData';
import { FoodCard } from './FoodCard';

/**
 * FeaturedMenu — Horizontal scrolling list of featured/large food cards.
 */
export function FeaturedMenu() {
  const featuredItems = MENU_ITEMS.filter(item => item.category === 'Featured');

  return (
    <div className="mt-8">
      <div className="px-4 sm:px-6 max-w-(--container-page) mx-auto mb-4">
        <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">Featured Items</h2>
        <p className="text-sm text-muted-foreground">Chef recommendations and best sellers</p>
      </div>

      <div className="flex w-full gap-4 overflow-x-auto px-4 pb-8 pt-2 scrollbar-hide sm:px-6 max-w-(--container-page) mx-auto">
        {featuredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1 }}
          >
            <FoodCard food={item} featured={true} />
          </motion.div>
        ))}
        <div className="w-2 shrink-0 sm:w-4" />
      </div>
    </div>
  );
}
