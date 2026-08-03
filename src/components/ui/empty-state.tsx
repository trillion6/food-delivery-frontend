import { motion } from 'framer-motion';
import { type LucideIcon, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DURATION, EASING } from '@/constants/design-system';
import { cn } from '@/lib/utils';

/**
 * EmptyState — premium empty/result placeholder.
 *
 * Shows an animated icon, title, optional description and action CTA.
 * Used by pages with no results (e.g. filtered restaurant list).
 * Kept in `ui/` because it's generic; pages add their own copy/icons.
 */
export interface EmptyStateProps {
  /** Icon to render inside the floating badge (defaults to SearchX) */
  icon?: LucideIcon;
  /** Short heading, e.g. "No restaurants found" */
  title: string;
  /** Supporting copy, e.g. "Try a different cuisine or remove filters" */
  description?: string;
  /** CTA label — renders a button when provided */
  actionLabel?: string;
  /** CTA handler */
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon: Icon = SearchX,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: DURATION.base, ease: EASING.out }}
      role="status"
      className={cn(
        'flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center',
        className,
      )}
    >
      {/* Floating animated icon badge */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex size-20 items-center justify-center rounded-3xl bg-primary-soft text-primary shadow-lg shadow-primary/20"
      >
        {/* Pulsing halo */}
        <span aria-hidden className="absolute inset-0 rounded-3xl bg-primary/15" />
        <Icon className="size-9" aria-hidden />
      </motion.div>

      <div className="space-y-1.5">
        <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
        {description && (
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction} className="mt-2">
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}
