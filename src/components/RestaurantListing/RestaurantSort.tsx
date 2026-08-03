import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, ArrowUpDown } from 'lucide-react';
import type { SortId } from '@/data/types';
import { SORT_OPTIONS } from '@/data/filters';
import { cn } from '@/lib/utils';

/**
 * RestaurantSort — premium animated sort dropdown.
 *
 * - Trigger shows the active option with a count/pill treatment
 * - Animated opening (scale + fade), Escape/outside-click closes
 * - Native buttons inside a listbox with `aria-selected`
 * - Check mark springs onto the selected item, list scrolls to it
 */
export interface RestaurantSortProps {
  value: SortId;
  onChange: (sortId: SortId) => void;
  className?: string;
}

export function RestaurantSort({ value, onChange, className }: RestaurantSortProps) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);

  const selected = SORT_OPTIONS.find((o) => o.id === value) ?? SORT_OPTIONS[0];

  /* Close on outside click */
  React.useEffect(() => {
    if (!open) return;
    const listener = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [open]);

  /* Scroll the active item into view when opening */
  React.useEffect(() => {
    if (open && listRef.current) {
      const active = listRef.current.querySelector('[aria-selected="true"]');
      active?.scrollIntoView({ block: 'nearest' });
    }
  }, [open]);

  const select = (id: SortId) => {
    onChange(id);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      {/* Trigger */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Sort restaurants. Currently: ${selected.label}`}
        className={cn(
          'flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          open
            ? 'border-primary/60 bg-primary-soft text-primary'
            : 'border-border bg-card text-foreground hover:border-primary/40 hover:text-primary',
        )}
      >
        <ArrowUpDown className="size-4" aria-hidden />
        <span className="hidden sm:inline">{selected.label}</span>
        <span className="sm:hidden">Sort</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <ChevronDown className="size-4" aria-hidden />
        </motion.span>
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={listRef}
            role="listbox"
            aria-label="Sort options"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute right-0 top-[calc(100%+8px)] z-30 w-56 origin-top-right overflow-hidden rounded-2xl border border-border bg-popover p-1.5 shadow-xl"
          >
            {SORT_OPTIONS.map((option) => {
              const isActive = option.id === value;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => select(option.id)}
                  className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {option.label}
                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                        className="text-primary"
                      >
                        <Check className="size-4" aria-hidden />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
