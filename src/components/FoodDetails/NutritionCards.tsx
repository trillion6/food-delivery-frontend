import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { NutritionInfo } from '@/data/foodDetailsMockData';
import * as React from 'react';

interface NutritionCardsProps {
  nutrition: NutritionInfo;
}

/**
 * NutritionCards — Interactive expandable nutrition section.
 */
export function NutritionCards({ nutrition }: NutritionCardsProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const mainStats = [
    { label: 'Calories', value: nutrition.calories },
    { label: 'Protein', value: nutrition.protein },
    { label: 'Fat', value: nutrition.fat },
  ];

  const extendedStats = [
    { label: 'Carbs', value: nutrition.carbs },
    { label: 'Sugar', value: nutrition.sugar },
    { label: 'Fiber', value: nutrition.fiber },
  ];

  return (
    <div className="flex flex-col gap-4 px-6 py-4 border-t border-border/50">
      <div 
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h3 className="font-display text-lg font-bold text-foreground">Nutrition Facts</h3>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="size-5 text-muted-foreground" />
        </motion.div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {mainStats.map(stat => (
            <div key={stat.label} className="flex flex-col items-center justify-center rounded-xl bg-secondary/50 p-3 border border-border/30">
              <span className="font-display text-lg font-bold text-foreground">{stat.value}</span>
              <span className="text-xs text-muted-foreground font-medium">{stat.label}</span>
            </div>
          ))}
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-3 gap-2 pt-1">
                {extendedStats.map(stat => (
                  <div key={stat.label} className="flex flex-col items-center justify-center rounded-xl bg-secondary/20 p-3 border border-border/30">
                    <span className="font-display text-base font-bold text-foreground">{stat.value}</span>
                    <span className="text-xs text-muted-foreground font-medium">{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
