import { Skeleton } from '@/components/ui/skeleton';

/**
 * FoodSkeleton — Shimmer loaders for the entire food details page.
 */
export function FoodSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Skeleton */}
      <Skeleton className="h-[50vh] min-h-[400px] w-full rounded-none" />
      
      {/* Info Skeleton */}
      <div className="relative z-10 -mt-8 px-6 pt-8 pb-4 bg-background rounded-t-[2.5rem]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2 flex-1">
            <Skeleton className="h-10 w-3/4 rounded-xl" />
            <Skeleton className="h-5 w-1/2 rounded-md" />
          </div>
          <div className="flex flex-col gap-1 items-end">
            <Skeleton className="h-8 w-16 rounded-lg" />
            <Skeleton className="h-4 w-12 rounded-md" />
          </div>
        </div>
        
        <Skeleton className="mt-4 h-4 w-full rounded-md" />
        <Skeleton className="mt-2 h-4 w-5/6 rounded-md" />

        <div className="mt-6 flex gap-3">
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
      </div>

      {/* Customization Skeleton */}
      <div className="mt-4 px-6 flex flex-col gap-6">
        <Skeleton className="h-20 w-full rounded-2xl" />
        <Skeleton className="h-20 w-full rounded-2xl" />
        <Skeleton className="h-20 w-full rounded-2xl" />
      </div>
      
      {/* Purchase Bar Skeleton */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-safe">
        <div className="mb-4 mx-4 w-full max-w-2xl bg-background p-2 rounded-[2rem]">
          <Skeleton className="h-14 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}
