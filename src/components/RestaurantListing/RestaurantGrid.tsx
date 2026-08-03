import { AnimatePresence, motion } from 'framer-motion';
import type { Restaurant } from '@/data/types';
import { RestaurantCard } from './RestaurantCard';
import { staggerContainer, fadeUp, DURATION, EASING } from '@/constants/design-system';

/**
 * RestaurantGrid — animated responsive grid of RestaurantCards.
 * - Staggered entrance per card
 * - `layout` animations make grid/list + filter changes morph smoothly
 * - AnimatePresence handles exit (removal when filters change)
 */
export function RestaurantGrid({ restaurants }: { restaurants: Restaurant[] }) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 gap-5 xs:grid-cols-2 sm:gap-6 xl:grid-cols-3"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {restaurants.map((restaurant) => (
          <motion.li
            key={restaurant.id}
            layout
            variants={fadeUp}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: DURATION.fast, ease: EASING.standard } }}
            className="h-full"
          >
            <RestaurantCard restaurant={restaurant} layout="grid" className="h-full" />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
