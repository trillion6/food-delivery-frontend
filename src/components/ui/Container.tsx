import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/**
 * Container — the page-level layout wrapper.
 *
 * Centers content, caps the width at the `container-page` token (72rem),
 * and applies responsive gutters (20px → 32px → 48px). All page sections
 * should be wrapped in a Container so the vertical grid aligns perfectly.
 *
 * `size="narrow"` caps at 48rem for reading-focused content
 * (forms, articles, auth screens).
 */
type ContainerSize = 'page' | 'narrow';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Width constraint. Defaults to the standard 72rem page container. */
  size?: ContainerSize;
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size = 'page', children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'mx-auto w-full',
        size === 'page'
          ? 'max-w-(--container-page)'
          : 'max-w-(--container-narrow)',
        'px-5 sm:px-8 lg:px-12',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);

Container.displayName = 'Container';
