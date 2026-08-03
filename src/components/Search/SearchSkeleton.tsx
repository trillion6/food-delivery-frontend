import { motion } from 'framer-motion';

export function SearchSkeleton() {
  return (
    <div className="px-4 py-6 flex flex-col gap-4 pb-24">
      {/* Result Count Skeleton */}
      <div className="h-6 w-32 bg-secondary rounded-md animate-pulse mb-2" />

      {/* Cards Skeleton */}
      {[1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.1 }}
          className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border border-border/50 shadow-sm pointer-events-none"
        >
          {/* Image */}
          <div className="h-40 sm:h-32 w-full sm:w-32 shrink-0 rounded-xl bg-secondary animate-pulse" />
          
          {/* Content */}
          <div className="flex flex-1 flex-col justify-between py-1 gap-2">
            <div>
              <div className="h-6 w-3/4 bg-secondary rounded-md animate-pulse mb-2" />
              <div className="h-4 w-full bg-secondary rounded-md animate-pulse" />
            </div>
            
            <div className="flex gap-2">
              <div className="h-4 w-12 bg-secondary rounded-md animate-pulse" />
              <div className="h-4 w-16 bg-secondary rounded-md animate-pulse" />
            </div>

            <div className="flex justify-between items-center mt-2">
              <div className="h-4 w-12 bg-secondary rounded-md animate-pulse" />
              <div className="h-8 w-16 bg-secondary rounded-full animate-pulse" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
