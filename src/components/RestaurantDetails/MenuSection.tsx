import { motion } from 'framer-motion';
import { MENU_ITEMS, MENU_CATEGORIES } from '@/data/restaurantDetailsMockData';
import { FoodCard } from './FoodCard';

/**
 * MenuSection — Groups all food items by category.
 */
export function MenuSection() {
  // Filter out 'Featured' category for the full list, since it has its own section
  const regularCategories = MENU_CATEGORIES.filter(c => c !== 'Featured');

  return (
    <div className="flex flex-col gap-10 px-4 pb-32 sm:px-6 max-w-(--container-page) mx-auto w-full">
      {regularCategories.map((category) => {
        const categoryItems = MENU_ITEMS.filter(item => item.category === category);
        
        if (categoryItems.length === 0) return null;

        return (
          <motion.section
            key={category}
            id={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="flex flex-col gap-4 scroll-mt-24"
          >
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">{category}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categoryItems.map(item => (
                <FoodCard key={item.id} food={item} />
              ))}
            </div>
          </motion.section>
        );
      })}
    </div>
  );
}
