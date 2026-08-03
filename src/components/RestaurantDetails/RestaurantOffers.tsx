import { motion } from 'framer-motion';
import { Tag } from 'lucide-react';
import { RESTAURANT_OFFERS } from '@/data/restaurantDetailsMockData';

/**
 * RestaurantOffers — Promotional glass cards with gradient backgrounds.
 */
export function RestaurantOffers() {
  return (
    <div className="mt-8 flex w-full gap-4 overflow-x-auto px-4 pb-4 scrollbar-hide sm:px-6 max-w-(--container-page) mx-auto">
      {RESTAURANT_OFFERS.map((offer, i) => (
        <motion.div
          key={offer.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 + i * 0.1 }}
          whileHover={{ y: -4 }}
          className={`group relative flex w-64 shrink-0 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${offer.gradient} p-4 text-white shadow-md`}
        >
          {/* Shimmer Effect */}
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
              <Tag className="size-5 text-white" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold leading-tight">{offer.title}</h3>
              <p className="text-xs text-white/90">{offer.description}</p>
            </div>
          </div>
        </motion.div>
      ))}
      <div className="w-2 shrink-0 sm:w-4" />
    </div>
  );
}
