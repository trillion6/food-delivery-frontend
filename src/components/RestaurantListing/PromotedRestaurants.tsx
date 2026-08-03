import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, ArrowRight } from 'lucide-react';
import type { Restaurant } from '@/data/types';
import { Parallax } from '@/animations';
import { fadeUp, staggerContainer } from '@/constants/design-system';

/**
 * PromotedRestaurants — editorial featured carousel.
 *
 * Large, magazine-style cards that scroll horizontally with parallax
 * cover imagery. Featured restaurants come from `PROMOTED_RESTAURANTS`.
 * Each card is a full-bleed link to /restaurants/:id.
 */
export function PromotedRestaurants({ restaurants }: { restaurants: Restaurant[] }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 hide-scrollbar"
    >
      {restaurants.map((restaurant) => (
        <motion.div
          key={restaurant.id}
          variants={fadeUp}
          className="w-[86%] shrink-0 snap-center sm:w-[58%] md:w-[46%] lg:w-[38%]"
        >
          <Link
            to={`/restaurants/${restaurant.id}`}
            className="group relative block h-64 overflow-hidden rounded-3xl border border-border shadow-lg transition-shadow duration-500 hover:shadow-2xl hover:shadow-primary/15 sm:h-72"
            aria-label={`${restaurant.name} — featured restaurant`}
          >
            {/* Gradient cover with parallax */}
            <Parallax speed={0.35} range={60} className="absolute -inset-y-10 inset-x-0">
              <div
                aria-hidden
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                style={{ background: restaurant.cover }}
              />
            </Parallax>

            {/* Dark scrim for readability */}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

            {/* Badge */}
            <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-lg shadow-primary/30">
              Featured
            </span>

            {/* Content */}
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <div className="mb-1 text-4xl drop-shadow" aria-hidden>{restaurant.logo}</div>
              <h3 className="font-display text-xl font-bold leading-tight">
                {restaurant.name}
              </h3>
              <p className="text-sm text-white/80">{restaurant.cuisine.join(' · ')}</p>

              <div className="mt-2 flex items-center gap-3 text-xs font-medium text-white/90">
                <span className="flex items-center gap-1">
                  <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
                  {restaurant.rating.toFixed(1)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" aria-hidden />
                  {restaurant.deliveryTime} min
                </span>
                <span>{restaurant.distance.toFixed(1)} km</span>
                <span className="ml-auto flex items-center gap-1 font-semibold text-white transition-transform duration-300 group-hover:translate-x-1">
                  Explore <ArrowRight className="size-4" aria-hidden />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
