import { motion } from 'framer-motion';

const FILTERS = ['All', 'Unread', 'Orders', 'Offers', 'Rewards', 'Payments', 'System'];

interface FilterBarProps {
  activeFilter: string;
  onChange: (filter: string) => void;
}

export function FilterBar({ activeFilter, onChange }: FilterBarProps) {
  return (
    <div className="bg-background pb-3">
      <div className="flex overflow-x-auto gap-2 px-4 scrollbar-hide">
        {FILTERS.map(filter => (
          <button
            key={filter}
            onClick={() => onChange(filter)}
            className="relative px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors"
          >
            {activeFilter === filter ? (
              <motion.div
                layoutId="notifFilter"
                className="absolute inset-0 bg-primary rounded-full shadow-md shadow-primary/20"
                initial={false}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            ) : (
              <div className="absolute inset-0 bg-secondary rounded-full" />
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
