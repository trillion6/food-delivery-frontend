import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { RestaurantFilterId } from '@/data/types';
import { getFilterById } from '@/data/filters';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * FilterSheet — mobile bottom-sheet with the full filter chip grid.
 * Slides up with a spring, dims the backdrop, locks scroll behind it.
 * Desktop chips live inline on the page; this sheet is for small screens.
 */
export interface FilterSheetProps {
  open: boolean;
  onClose: () => void;
  options: RestaurantFilterId[];
  selected: RestaurantFilterId[];
  onToggle: (filterId: RestaurantFilterId) => void;
  onClear: () => void;
}

export function FilterSheet({
  open,
  onClose,
  options,
  selected,
  onToggle,
  onClear,
}: FilterSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close filters"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
          />

          {/* Sheet */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Filter restaurants"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed inset-x-0 bottom-0 z-[70] rounded-t-3xl border border-b-0 border-border bg-card p-5 pb-8 shadow-2xl"
          >
            {/* Grab handle */}
            <div aria-hidden className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-muted-foreground/30" />

            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-foreground">Filters</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close filters"
                className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Chips — reuse the same visual language as inline chips */}
            <div className="flex flex-wrap gap-2">
              {options.map((id) => {
                const definition = getFilterById(id);
                if (!definition) return null;
                const isActive = selected.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onToggle(id)}
                    className={cn(
                      'select-none rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300',
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                        : 'border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-primary',
                    )}
                  >
                    {definition.label}
                  </button>
                );
              })}
            </div>

            {/* Actions */}
            <div className="mt-6 flex gap-3">
              <Button variant="outline" className="flex-1" onClick={onClear}>
                Clear all
              </Button>
              <Button className="flex-1" onClick={onClose}>
                Show {selected.length ? `${selected.length} filter${selected.length > 1 ? 's' : ''}` : 'results'}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
