import { motion, type Variants } from 'framer-motion';
import { POPULAR_RESTAURANTS } from '@/data/homeMockData';
import { PremiumRestaurantCard } from '../RestaurantCard/PremiumRestaurantCard';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
};

/**
 * PopularGrid — Grid layout of PremiumRestaurantCards with stagger animations.
 */
export function PopularGrid() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-1 gap-6 px-4 pb-24 sm:grid-cols-2 lg:grid-cols-3 sm:px-6"
    >
      {POPULAR_RESTAURANTS.map((restaurant) => (
        <motion.div key={restaurant.id} variants={itemVariants}>
          <PremiumRestaurantCard restaurant={restaurant} />
        </motion.div>
      ))}
    </motion.div>
  );
}
