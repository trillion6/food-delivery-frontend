import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Skeleton — shimmer loading placeholder.
 *
 * Renders a rounded pulse/shimmer box that announces itself to screen
 * readers as loading content (`aria-hidden` decorative variants can pass
 * `withAriaLabel={false}`). Compose with divs for complex skeletons.
 *
 * @example
 * <div className="space-y-4">
 *   <Skeleton className="h-40 w-full rounded-2xl" />
 *   <Skeleton className="h-4 w-3/4" />
 * </div>
 */
export function Skeleton({
  className,
  withAriaLabel = true,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  /** Wrap in a visually-hidden "Loading" label for screen readers */
  withAriaLabel?: boolean;
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl bg-muted',
        'after:absolute after:inset-0 after:-translate-x-full after:animate-shimmer',
        'after:bg-gradient-to-r after:from-transparent after:via-background/60 after:to-transparent',
        className,
      )}
      {...(withAriaLabel
        ? { role: 'status', 'aria-label': 'Loading' }
        : { 'aria-hidden': true })}
      {...props}
    />
  );
}
