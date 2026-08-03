import { motion } from 'framer-motion';
import { Plus, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FoodCardProps {
  food: {
    name: string;
    restaurant: string;
    price: number;
    rating: number;
    image: string;
  };
}

/**
 * FoodCard — Premium horizontal card for trending foods with animated add button.
 */
export function FoodCard({ food }: FoodCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative flex w-64 shrink-0 flex-col overflow-hidden rounded-3xl bg-card p-3 shadow-sm transition-shadow hover:shadow-xl hover:shadow-primary/5 dark:shadow-none dark:border dark:border-white/5"
    >
      <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-secondary">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          src={food.image}
          alt={food.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-xs font-bold shadow-sm backdrop-blur-md">
          <Star className="size-3 fill-highlight text-highlight" />
          {food.rating}
        </div>
      </div>

      <div className="mt-4 flex flex-col px-1 pb-1">
        <h3 className="font-display text-lg font-bold text-foreground line-clamp-1">{food.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-1">{food.restaurant}</p>
        
        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-xl font-extrabold text-foreground">
            ${food.price.toFixed(2)}
          </span>
          <Button 
            variant="primary" 
            size="icon" 
            className="size-10 rounded-full shadow-md shadow-primary/20 transition-transform group-hover:scale-110 active:scale-95"
          >
            <Plus className="size-5" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
