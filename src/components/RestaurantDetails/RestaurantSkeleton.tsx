import { Skeleton } from '@/components/ui/skeleton';

/**
 * RestaurantSkeleton — Shimmer loaders for the entire page.
 */
export function RestaurantSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Skeleton */}
      <Skeleton className="h-72 sm:h-80 md:h-96 w-full rounded-none" />
      
      {/* Info Skeleton */}
      <div className="relative z-10 -mt-10 px-4 sm:px-6 max-w-(--container-page) mx-auto">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-2 flex-1">
            <Skeleton className="h-10 w-3/4 rounded-xl" />
            <Skeleton className="h-5 w-1/2 rounded-md" />
          </div>
          <Skeleton className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl shrink-0" />
        </div>
        
        <div className="mt-6 flex gap-3">
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
        
        <Skeleton className="mt-6 h-16 w-full rounded-2xl" />
        
        {/* Actions Skeleton */}
        <div className="mt-6 flex gap-2">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-20 flex-1 rounded-2xl" />
          ))}
        </div>
        
        {/* Menu Skeleton */}
        <div className="mt-12 flex gap-4 overflow-hidden">
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-48 w-72 shrink-0 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
