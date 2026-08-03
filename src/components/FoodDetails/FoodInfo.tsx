import { motion } from 'framer-motion';
import { Star, Clock, Flame, Leaf } from 'lucide-react';
import type { FoodDetail } from '@/data/foodDetailsMockData';

interface FoodInfoProps {
  food: FoodDetail;
}

/**
 * FoodInfo — Basic information and animated counters.
 */
export function FoodInfo({ food }: FoodInfoProps) {
  return (
    <div className="relative z-10 -mt-4 flex flex-col rounded-t-[2.5rem] bg-background px-6 pt-8 pb-4">
      {/* Title & Price */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {food.name}
          </motion.h1>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-sm font-medium text-primary mt-1"
          >
            {food.restaurantName} • {food.cuisine}
          </motion.span>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-end"
        >
          <span className="font-display text-2xl font-extrabold text-foreground">
            ${food.discountPrice ? food.discountPrice.toFixed(2) : food.price.toFixed(2)}
          </span>
          {food.discountPrice && (
            <span className="text-sm text-muted-foreground line-through">${food.price.toFixed(2)}</span>
          )}
        </motion.div>
      </div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-4 text-sm text-muted-foreground leading-relaxed"
      >
        {food.shortDescription}
      </motion.p>

      {/* Badges/Stats */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 rounded-full bg-highlight/10 px-3 py-1.5 text-sm font-semibold text-highlight">
          <Star className="size-4 fill-highlight" />
          <span>{food.rating}</span>
          <span className="text-xs font-normal text-highlight/70">({food.reviewsCount}+)</span>
        </div>
        
        <div className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-foreground">
          <Clock className="size-4 text-muted-foreground" />
          <span>{food.preparationTime}</span>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-orange-500/10 px-3 py-1.5 text-sm font-medium text-orange-600 dark:text-orange-400">
          <Flame className="size-4" />
          <span>{food.nutrition.calories}</span>
        </div>

        {food.isVeg ? (
          <div className="flex items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1.5 text-sm font-medium text-green-600 dark:text-green-400">
            <Leaf className="size-4" />
            <span>Veg</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1.5 text-sm font-medium text-red-600 dark:text-red-400">
            <div className="size-3 rounded-sm border border-current flex items-center justify-center">
              <div className="size-1.5 rounded-full bg-current" />
            </div>
            <span>Non-Veg</span>
          </div>
        )}
      </div>
    </div>
  );
}
