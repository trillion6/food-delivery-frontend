import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

/**
 * RestaurantSkeleton — shimmer placeholder that mirrors RestaurantCard.
 * Rendered while the (mock) listing "loads" and for infinite pagination.
 */
export function RestaurantSkeleton({
  layout = 'grid',
  className,
}: {
  layout?: 'grid' | 'list';
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        'overflow-hidden rounded-3xl border border-border bg-card p-3',
        layout === 'list' && 'md:flex gap-4',
        className,
      )}
    >
      {/* Cover */}
      <Skeleton
        withAriaLabel={false}
        className={cn(
          'rounded-2xl',
          layout === 'grid'
            ? 'h-44 xs:h-52 sm:h-56 w-full'
            : 'h-40 w-full md:h-44 md:w-72 md:shrink-0',
        )}
      />
      <div className="flex flex-1 flex-col gap-3 p-1 md:p-2">
        {/* Title line */}
        <Skeleton withAriaLabel={false} className="h-5 w-2/3" />
        {/* Cuisine line */}
        <Skeleton withAriaLabel={false} className="h-3.5 w-1/2" />
        {/* Stats row */}
        <div className="flex items-center gap-3">
          <Skeleton withAriaLabel={false} className="h-3.5 w-16" />
          <Skeleton withAriaLabel={false} className="h-3.5 w-14" />
          <Skeleton withAriaLabel={false} className="h-3.5 w-12" />
        </div>
        {/* Price row */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <Skeleton withAriaLabel={false} className="h-3.5 w-24" />
          <Skeleton withAriaLabel={false} className="h-6 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}
