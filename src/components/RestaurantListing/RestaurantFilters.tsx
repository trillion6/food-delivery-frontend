import { motion } from 'framer-motion';
import type { RestaurantFilterId } from '@/data/types';
import { getFilterById } from '@/data/filters';
import { cn } from '@/lib/utils';

/**
 * RestaurantFilters — horizontal animated filter chips.
 *
 * - Selected chip glows (soft ring + filled color), unselected shows a
 *   subtle border that lights up on hover
 * - Chips wrap on desktop, scroll horizontally on mobile
 * - Keyboard accessible (native buttons), `aria-pressed` reflects state
 */
export interface RestaurantFiltersProps {
  filters: RestaurantFilterId[];
  selected: RestaurantFilterId[];
  onToggle: (filterId: RestaurantFilterId) => void;
  className?: string;
}

export function RestaurantFilters({
  filters,
  selected,
  onToggle,
  className,
}: RestaurantFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter restaurants"
      className={cn(
        'flex gap-2 overflow-x-auto pb-2 hide-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0',
        className,
      )}
    >
      {filters.map((id) => {
        const definition = getFilterById(id);
        if (!definition) return null;
        const isActive = selected.includes(id);

        return (
          <motion.button
            key={id}
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onToggle(id)}
            aria-pressed={isActive}
            aria-label={`Filter by ${definition.label}`}
            className={cn(
              'relative shrink-0 select-none rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              isActive
                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                : 'border border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-primary',
            )}
          >
            {isActive && (
              <motion.span
                layoutId="filter-glow"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                aria-hidden
                className="absolute inset-0 rounded-full bg-primary shadow-[0_0_20px_rgba(249,115,22,0.5)]"
                style={{ zIndex: -1 }}
              />
            )}
            {definition.label}
          </motion.button>
        );
      })}
    </div>
  );
}
