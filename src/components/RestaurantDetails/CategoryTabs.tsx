import { motion } from 'framer-motion';
import { MENU_CATEGORIES } from '@/data/restaurantDetailsMockData';
import { cn } from '@/lib/utils';
import * as React from 'react';

/**
 * CategoryTabs — Sticky horizontal tabs for category navigation.
 */
export function CategoryTabs() {
  const [activeCategory, setActiveCategory] = React.useState(MENU_CATEGORIES[0]);

  return (
    <div className="sticky top-[72px] z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl mt-4">
      <div className="flex w-full gap-2 overflow-x-auto px-4 py-3 scrollbar-hide sm:px-6 max-w-(--container-page) mx-auto">
        {MENU_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-colors outline-none',
                isActive ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-category"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
        <div className="w-2 shrink-0 sm:w-4" />
      </div>
    </div>
  );
}
