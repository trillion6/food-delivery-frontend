
export function ProfileSkeleton() {
  return (
    <div className="flex min-h-screen flex-col bg-background pointer-events-none pb-24">
      {/* Header Skeleton */}
      <div className="h-64 rounded-b-[2.5rem] bg-secondary/30 relative flex flex-col items-center justify-end pb-8">
        <div className="h-28 w-28 rounded-full bg-secondary animate-pulse mb-4" />
        <div className="h-8 w-40 rounded-full bg-secondary animate-pulse mb-2" />
        <div className="h-4 w-24 rounded-full bg-secondary animate-pulse" />
      </div>

      <div className="px-4 py-6 flex flex-col gap-6">
        {/* User Summary Skeleton */}
        <div className="h-32 rounded-2xl bg-secondary/30 animate-pulse" />

        {/* Loyalty Card Skeleton */}
        <div className="h-40 rounded-3xl bg-secondary/30 animate-pulse" />

        {/* Quick Actions Skeleton */}
        <div className="grid grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-20 rounded-2xl bg-secondary/30 animate-pulse" />
          ))}
        </div>

        {/* Stats Skeleton */}
        <div className="grid grid-cols-2 gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 rounded-2xl bg-secondary/30 animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}
