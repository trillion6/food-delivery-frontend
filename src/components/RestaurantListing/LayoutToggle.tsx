import { motion } from 'framer-motion';
import { LayoutGrid, List } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * LayoutToggle — animated grid/list view switcher.
 * Uses a shared-layout pill (`layoutId`) so the active indicator slides
 * between icons with a spring. Keyboard accessible via aria-pressed.
 */
export type ListingLayout = 'grid' | 'list';

export interface LayoutToggleProps {
  value: ListingLayout;
  onChange: (layout: ListingLayout) => void;
  className?: string;
}

export function LayoutToggle({ value, onChange, className }: LayoutToggleProps) {
  const options: { id: ListingLayout; label: string; icon: typeof LayoutGrid }[] = [
    { id: 'grid', label: 'Grid view', icon: LayoutGrid },
    { id: 'list', label: 'List view', icon: List },
  ];

  return (
    <div
      role="group"
      aria-label="Change layout"
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-sm',
        className,
      )}
    >
      {options.map(({ id, label, icon: Icon }) => {
        const active = value === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={active}
            aria-label={label}
            className={cn(
              'relative flex size-9 items-center justify-center rounded-full transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1',
              active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-primary',
            )}
          >
            {active && (
              <motion.span
                layoutId="layout-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/30"
                aria-hidden
              />
            )}
            <Icon className="relative size-4.5" aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
