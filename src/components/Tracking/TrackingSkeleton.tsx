
export function TrackingSkeleton() {
  return (
    <div className="absolute inset-0 z-50 bg-background flex flex-col pointer-events-none">
      {/* Header Skeleton */}
      <div className="h-24 flex items-center justify-between px-4">
        <div className="h-10 w-10 rounded-full bg-secondary animate-pulse" />
        <div className="h-10 w-32 rounded-full bg-secondary animate-pulse" />
        <div className="flex gap-2">
          <div className="h-10 w-10 rounded-full bg-secondary animate-pulse" />
          <div className="h-10 w-10 rounded-full bg-secondary animate-pulse" />
        </div>
      </div>

      {/* Map Area Skeleton */}
      <div className="flex-1 bg-secondary/30 relative">
        <div className="absolute top-12 left-4 right-4 h-24 rounded-3xl bg-secondary animate-pulse" />
      </div>

      {/* Bottom Sheet Skeleton */}
      <div className="h-[60vh] bg-background rounded-t-[2.5rem] border-t border-border/50 p-6 flex flex-col gap-6">
        <div className="h-2 w-12 mx-auto rounded-full bg-secondary animate-pulse" />
        
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-secondary animate-pulse" />
          <div className="flex flex-col gap-2 flex-1">
            <div className="h-5 w-1/2 rounded-full bg-secondary animate-pulse" />
            <div className="h-4 w-3/4 rounded-full bg-secondary animate-pulse" />
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-4">
          <div className="h-12 w-full rounded-2xl bg-secondary animate-pulse" />
          <div className="h-12 w-full rounded-2xl bg-secondary animate-pulse" />
          <div className="h-12 w-full rounded-2xl bg-secondary animate-pulse" />
        </div>
      </div>
    </div>
  );
}
