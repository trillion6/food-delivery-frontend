import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/**
 * RecommendedSection — Large editorial-style image cards.
 */
export function RecommendedSection() {
  return (
    <div className="flex w-full gap-4 overflow-x-auto px-4 pb-8 scrollbar-hide sm:px-6">
      <motion.div
        whileHover={{ scale: 0.98 }}
        className="group relative h-72 w-80 shrink-0 overflow-hidden rounded-3xl"
      >
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
          alt="Healthy Choices"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 flex flex-col justify-end">
          <span className="mb-2 w-fit rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
            Curated
          </span>
          <h3 className="font-display text-2xl font-bold text-white">Healthy Choices for the Week</h3>
          <p className="mt-2 text-sm text-white/80">Discover top-rated salads and bowls.</p>
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white backdrop-blur-md transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
          <ArrowUpRight className="size-5" />
        </div>
      </motion.div>

      <motion.div
        whileHover={{ scale: 0.98 }}
        className="group relative h-72 w-80 shrink-0 overflow-hidden rounded-3xl"
      >
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
          alt="Late Night Cravings"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 flex flex-col justify-end">
          <span className="mb-2 w-fit rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-secondary-foreground">
            After Hours
          </span>
          <h3 className="font-display text-2xl font-bold text-white">Late Night Cravings</h3>
          <p className="mt-2 text-sm text-white/80">Open now and delivering hot.</p>
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white backdrop-blur-md transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
          <ArrowUpRight className="size-5" />
        </div>
      </motion.div>

      <div className="w-4 shrink-0 sm:w-6" />
    </div>
  );
}
