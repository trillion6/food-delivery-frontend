import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * FloatingFilter — bottom-right floating action button (mobile).
 * Appears after scrolling, opens the filter sheet. Count badge shows
 * how many filters are active.
 */
export interface FloatingFilterProps {
  activeCount: number;
  onClick: () => void;
  visible: boolean;
  className?: string;
}

export function FloatingFilter({
  activeCount,
  onClick,
  visible,
  className,
}: FloatingFilterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.8 }}
      animate={
        visible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 24, scale: 0.8 }
      }
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={cn('fixed bottom-24 right-5 z-40 sm:hidden', className)}
    >
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={onClick}
        aria-label={
          activeCount > 0
            ? `Open filters, ${activeCount} active`
            : 'Open filters'
        }
        className="relative flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/40"
      >
        <SlidersHorizontal className="size-6" aria-hidden />
        {activeCount > 0 && (
          <motion.span
            key={activeCount}
            initial={{ scale: 0.4 }}
            animate={{ scale: 1 }}
            className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full border-2 border-background bg-destructive text-xs font-bold text-destructive-foreground"
          >
            {activeCount}
          </motion.span>
        )}
      </motion.button>
    </motion.div>
  );
}
