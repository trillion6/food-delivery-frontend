import { AnimatePresence, motion } from 'framer-motion';
import type { Restaurant } from '@/data/types';
import { RestaurantCard } from './RestaurantCard';
import { staggerContainer, fadeUp, DURATION, EASING } from '@/constants/design-system';

/**
 * RestaurantList — vertical list layout (list view).
 * Wide single-column cards with staggered entrance and layout morphing.
 */
export function RestaurantList({ restaurants }: { restaurants: Restaurant[] }) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-4 sm:gap-5"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {restaurants.map((restaurant) => (
          <motion.li
            key={restaurant.id}
            layout
            variants={fadeUp}
            exit={{ opacity: 0, scale: 0.97, transition: { duration: DURATION.fast, ease: EASING.standard } }}
          >
            <RestaurantCard restaurant={restaurant} layout="list" />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
