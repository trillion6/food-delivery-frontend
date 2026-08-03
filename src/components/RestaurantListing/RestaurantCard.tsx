import * as React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star,
  Clock,
  MapPin,
  Bike,
  Heart,
  BadgeCheck,
  Zap,
} from 'lucide-react';
import type { Restaurant } from '@/data/types';
import { useFavorites } from '@/contexts/FavoritesContext';
import { DURATION, EASING } from '@/constants/design-system';
import { cn } from '@/lib/utils';

/**
 * RestaurantCard — the premium, reusable restaurant surface.
 *
 * One component renders both the grid (portrait) and list (horizontal)
 * card via the `layout` prop — zero duplicated markup, consistent
 * animations, one source of truth.
 *
 * Interactions:
 * - Image zooms + tilts on hover, card lifts with animated shadow
 * - Favorite heart pops with a spring on toggle
 * - Verified badge glows; offer badge pulses
 * - Whole card is an accessible <Link> to /restaurants/:id
 *
 * Layout: grid → stacked cover + info; list → horizontal, image left.
 */
export interface RestaurantCardProps {
  restaurant: Restaurant;
  layout?: 'grid' | 'list';
  className?: string;
}

const priceLevelLabel: Record<Restaurant['avgPrice'], string> = {
  $: '₹200 for two',
  $$: '₹400 for two',
  $$$: '₹800 for two',
};

export function RestaurantCard({
  restaurant,
  layout = 'grid',
  className,
}: RestaurantCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(restaurant.id);

  const handleFavoriteToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(restaurant.id);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: DURATION.base, ease: EASING.out }}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-500',
        'hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30',
        layout === 'list' && 'md:flex md:items-stretch',
        className,
      )}
    >
      <Link
        to={`/restaurants/${restaurant.id}`}
        className="flex h-full flex-col outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* ============ Cover ============ */}
        <div
          className={cn(
            'relative overflow-hidden',
            layout === 'grid' ? 'h-44 xs:h-52 sm:h-56' : 'h-40 md:h-auto md:w-72 md:shrink-0',
          )}
        >
          {/* Gradient artwork + emoji (self-contained, offline-safe) */}
          <div
            aria-hidden
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
            style={{ background: restaurant.cover }}
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10"
          />
          {/* Emoji logo watermark */}
          <div
            aria-hidden
            className="absolute right-4 top-1/2 -translate-y-1/2 text-6xl drop-shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 sm:text-7xl"
          >
            {restaurant.logo}
          </div>

          {/* Offer badge — top left, pulsing */}
          {restaurant.offers[0] && (
            <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground shadow-lg shadow-primary/30 animate-pulse-soft">
              {restaurant.offers[0]}
            </span>
          )}

          {/* Favorite — top right, glassy, springy */}
          <motion.button
            type="button"
            onClick={handleFavoriteToggle}
            aria-label={
              favorited
                ? `Remove ${restaurant.name} from favorites`
                : `Add ${restaurant.name} to favorites`
            }
            aria-pressed={favorited}
            whileTap={{ scale: 0.8 }}
            className={cn(
              'absolute right-3 top-3 flex size-10 items-center justify-center rounded-full glass shadow-md transition-colors',
              favorited ? 'text-destructive' : 'text-foreground hover:text-destructive',
            )}
          >
            <motion.span
              key={favorited ? 'full' : 'outline'}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <Heart className="size-5" fill={favorited ? 'currentColor' : 'none'} />
            </motion.span>
          </motion.button>

          {/* Open status pill — bottom left */}
          <span
            className={cn(
              'absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md',
              restaurant.isOpen
                ? 'bg-emerald-500/90 text-white'
                : 'bg-muted/90 text-muted-foreground',
            )}
          >
            <span
              className={cn(
                'size-1.5 rounded-full',
                restaurant.isOpen ? 'bg-white animate-pulse-soft' : 'bg-muted-foreground',
              )}
            />
            {restaurant.isOpen ? 'Open now' : 'Closed'}
          </span>
        </div>

        {/* ============ Body ============ */}
        <div
          className={cn(
            'flex flex-1 flex-col gap-3 p-4',
            layout === 'list' && 'md:p-5',
          )}
        >
          {/* Name + verified */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-display text-base font-bold text-foreground sm:text-lg">
                {restaurant.name}
              </h3>
              <p className="truncate text-sm text-muted-foreground">
                {restaurant.cuisine.join(' · ')}
              </p>
            </div>
            {restaurant.isVerified && (
              <span
                title="Verified restaurant"
                className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary shadow-sm animate-pulse-soft"
              >
                <BadgeCheck className="size-4" aria-hidden />
              </span>
            )}
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-muted-foreground">
            <span className="flex items-center gap-1 font-bold text-foreground">
              <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden />
              {restaurant.rating.toFixed(1)}
              <span className="font-normal text-muted-foreground">
                ({restaurant.reviews.toLocaleString()})
              </span>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden />
              {restaurant.deliveryTime} min
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden />
              {restaurant.distance.toFixed(1)} km
            </span>
            {restaurant.deliveryFee > 0 ? (
              <span className="flex items-center gap-1">
                <Bike className="size-3.5" aria-hidden />
                ₹{restaurant.deliveryFee}
              </span>
            ) : (
              <span className="flex items-center gap-1 font-semibold text-success">
                <Zap className="size-3.5" aria-hidden />
                Free delivery
              </span>
            )}
          </div>

          {/* Divider + price / promo */}
          <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-3 text-xs text-muted-foreground">
            <span>{priceLevelLabel[restaurant.avgPrice]}</span>
            {restaurant.isNew && (
              <span className="rounded-full bg-secondary px-2.5 py-0.5 font-semibold text-secondary-foreground">
                NEW
              </span>
            )}
            {restaurant.isPremium && (
              <span className="rounded-full bg-highlight/15 px-2.5 py-0.5 font-semibold text-amber-600 dark:text-amber-400">
                Premium
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
