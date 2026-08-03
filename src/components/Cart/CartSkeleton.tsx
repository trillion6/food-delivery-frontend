import { Skeleton } from '@/components/ui/skeleton';

export function CartSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Skeleton */}
      <header className="sticky top-0 z-50 flex h-16 items-center border-b border-border/50 bg-background/80 px-4">
        <Skeleton className="h-10 w-10 rounded-full mr-3" />
        <Skeleton className="h-6 w-32 rounded-md" />
      </header>

      <main className="pb-32">
        {/* Address Skeleton */}
        <div className="px-4 pt-6 pb-2">
          <Skeleton className="h-6 w-24 rounded-md mb-3" />
          <Skeleton className="h-28 w-full rounded-3xl" />
        </div>

        {/* Cart Items Skeleton */}
        <div className="px-4 py-4 flex flex-col gap-4">
          <Skeleton className="h-32 w-full rounded-3xl" />
          <Skeleton className="h-32 w-full rounded-3xl" />
        </div>

        {/* Coupon Skeleton */}
        <div className="px-4 py-4">
          <Skeleton className="h-6 w-32 rounded-md mb-4" />
          <Skeleton className="h-20 w-full rounded-2xl" />
        </div>

        {/* Summary Skeleton */}
        <div className="px-4 py-6">
          <Skeleton className="h-6 w-32 rounded-md mb-4" />
          <Skeleton className="h-48 w-full rounded-3xl" />
        </div>
      </main>
      
      {/* Checkout Bar Skeleton */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-safe">
        <div className="mb-4 mx-4 w-full max-w-2xl bg-background p-2 rounded-[2rem]">
          <Skeleton className="h-14 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}
