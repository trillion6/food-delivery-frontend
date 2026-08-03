
export function WishlistSkeleton() {
  return (
    <div className="flex flex-col gap-6 px-4 py-4 w-full">
      {/* Header Skeleton */}
      <div className="h-10 w-48 bg-secondary rounded-xl animate-pulse mb-4" />
      
      <div className="flex gap-4">
        <div className="flex-1 h-24 bg-secondary rounded-2xl animate-pulse" />
        <div className="flex-1 h-24 bg-secondary rounded-2xl animate-pulse" />
      </div>

      {/* Filters Skeleton */}
      <div className="flex gap-2 mt-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-10 w-24 bg-secondary rounded-full animate-pulse shrink-0" />
        ))}
      </div>

      {/* Grid Skeleton */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="flex flex-col gap-2">
            <div className="aspect-[4/3] bg-secondary rounded-3xl animate-pulse" />
            <div className="h-5 w-3/4 bg-secondary rounded-md animate-pulse" />
            <div className="h-4 w-1/2 bg-secondary rounded-md animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
