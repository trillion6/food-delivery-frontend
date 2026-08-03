import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, SlidersHorizontal, Map } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * ListingHeader — sticky glassmorphism app bar for the listing page.
 *
 * - Back button, title, and header actions (search / filter / map)
 * - Becomes blurred + gains a border when the page scrolls
 * - Header actions bubble into the search/filter states via callbacks
 */
export interface ListingHeaderProps {
  /** Scroll past this px to activate the "scrolled" glass state */
  threshold?: number;
  onSearchClick?: () => void;
  onFilterClick?: () => void;
  onMapClick?: () => void;
  activeFilterCount?: number;
  className?: string;
}

export function ListingHeader({
  threshold = 24,
  onSearchClick,
  onFilterClick,
  onMapClick,
  activeFilterCount = 0,
  className,
}: ListingHeaderProps) {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  const actionButton =
    'relative flex size-10 items-center justify-center rounded-full border border-border bg-card/70 text-foreground shadow-sm transition-all duration-300 hover:scale-105 hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-500',
        scrolled ? 'glass-strong shadow-lg' : 'bg-background/0',
        className,
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-(--container-page) items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <motion.button
          type="button"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className={actionButton}
        >
          <ArrowLeft className="size-5" aria-hidden />
        </motion.button>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-lg font-bold text-foreground"
        >
          Restaurants
        </motion.h1>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            onClick={onSearchClick}
            aria-label="Search restaurants"
            className={actionButton}
          >
            <Search className="size-4.5" aria-hidden />
          </motion.button>

          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            onClick={onFilterClick}
            aria-label="Filter restaurants"
            className={cn(
              actionButton,
              activeFilterCount > 0 && 'border-primary/50 text-primary',
            )}
          >
            <SlidersHorizontal className="size-4.5" aria-hidden />
            {activeFilterCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                {activeFilterCount}
              </span>
            )}
          </motion.button>

          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            onClick={onMapClick}
            aria-label="Open map view"
            className={actionButton}
          >
            <Map className="size-4.5" aria-hidden />
          </motion.button>
        </div>
      </div>
    </header>
  );
}
