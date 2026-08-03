import { motion } from 'framer-motion';
import { HOME_CATEGORIES } from '@/data/homeMockData';
import { cn } from '@/lib/utils';
import * as React from 'react';

/**
 * CategoryRow — Horizontal scrolling list of food categories.
 */
export function CategoryRow() {
  const [selectedId, setSelectedId] = React.useState(HOME_CATEGORIES[0].id);

  return (
    <div className="mt-8 flex w-full gap-4 overflow-x-auto px-4 pb-4 scrollbar-hide sm:px-6">
      {HOME_CATEGORIES.map((category) => {
        const isSelected = selectedId === category.id;
        return (
          <motion.button
            key={category.id}
            onClick={() => setSelectedId(category.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              'group relative flex min-w-[72px] flex-col items-center justify-center gap-3 rounded-full p-2 pb-4 transition-colors outline-none',
              isSelected ? 'bg-primary shadow-lg shadow-primary/30' : 'bg-transparent'
            )}
          >
            <div
              className={cn(
                'flex size-14 items-center justify-center rounded-full text-2xl transition-colors',
                isSelected ? 'bg-white' : category.color
              )}
            >
              {category.icon}
            </div>
            <span
              className={cn(
                'text-xs font-semibold transition-colors',
                isSelected ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-foreground'
              )}
            >
              {category.title}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
