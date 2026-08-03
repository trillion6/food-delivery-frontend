
export function NotificationSkeleton() {
  return (
    <div className="flex flex-col gap-6 px-4 py-4 w-full">
      {/* Search Bar Skeleton */}
      <div className="h-12 w-full bg-secondary rounded-2xl animate-pulse mb-2" />
      
      {/* Filters Skeleton */}
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="h-9 w-20 bg-secondary rounded-full animate-pulse shrink-0" />
        ))}
      </div>

      <div className="mt-4">
        <div className="h-6 w-32 bg-secondary rounded-md animate-pulse mb-4" />
        
        {/* List items skeleton */}
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="flex gap-4 mb-4 p-4 rounded-2xl bg-secondary/50 animate-pulse">
            <div className="h-12 w-12 rounded-full bg-secondary shrink-0" />
            <div className="flex-1">
              <div className="h-5 w-3/4 bg-secondary rounded-md mb-2" />
              <div className="h-4 w-full bg-secondary rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
