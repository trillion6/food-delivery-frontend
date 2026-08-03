import { motion } from 'framer-motion';

const FILTERS = ['All', 'Collections', 'Foods', 'Restaurants', 'Recently Added'];

interface WishlistFiltersProps {
  activeFilter: string;
  onChange: (filter: string) => void;
}

export function WishlistFilters({ activeFilter, onChange }: WishlistFiltersProps) {
  return (
    <div className="px-4 py-2 bg-background/80 backdrop-blur-md sticky top-0 z-30">
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
        {FILTERS.map(filter => (
          <button
            key={filter}
            onClick={() => onChange(filter)}
            className="relative px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors"
          >
            {activeFilter === filter && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 bg-primary rounded-full"
                initial={false}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
            <span className={`relative z-10 ${activeFilter === filter ? 'text-primary-foreground' : 'text-foreground hover:text-primary'}`}>
              {filter}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
