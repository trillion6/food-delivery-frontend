
export function SettingsSkeleton() {
  return (
    <div className="flex flex-col gap-8 px-4 py-8 w-full min-h-screen bg-background">
      {/* Header Skeleton */}
      <div className="flex justify-between items-center">
        <div className="h-8 w-32 bg-secondary rounded-lg animate-pulse" />
        <div className="h-10 w-10 bg-secondary rounded-full animate-pulse" />
      </div>

      {/* Sections */}
      {[1, 2, 3].map((section) => (
        <div key={section} className="flex flex-col gap-2">
          {/* Section Title */}
          <div className="h-4 w-24 bg-secondary rounded-md animate-pulse ml-2" />
          
          {/* Card */}
          <div className="bg-secondary/30 rounded-2xl border border-secondary p-4 flex flex-col gap-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center gap-4">
                <div className="h-10 w-10 bg-secondary rounded-xl animate-pulse shrink-0" />
                <div className="flex-1">
                  <div className="h-4 w-1/2 bg-secondary rounded-md animate-pulse mb-1" />
                  <div className="h-3 w-3/4 bg-secondary rounded-md animate-pulse" />
                </div>
                <div className="h-6 w-10 bg-secondary rounded-full animate-pulse shrink-0" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
