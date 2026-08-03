import { motion } from 'framer-motion';
import { Heart, Star, Clock, Bike } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as React from 'react';

interface PremiumRestaurantCardProps {
  restaurant: {
    id: string;
    name: string;
    cuisine: string;
    rating: number;
    deliveryTime: string;
    distance: string;
    deliveryFee: string;
    image: string;
  };
}

/**
 * PremiumRestaurantCard — Beautiful restaurant card with image zoom and lift effects.
 */
export function PremiumRestaurantCard({ restaurant }: PremiumRestaurantCardProps) {
  const [isFavorite, setIsFavorite] = React.useState(false);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-sm transition-all duration-300 hover:shadow-2xl hover:shadow-black/5 dark:shadow-none dark:border dark:border-white/5 dark:hover:border-white/10"
    >
      <div className="relative h-48 w-full overflow-hidden bg-secondary sm:h-56">
        <motion.img
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover"
        />
        
        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute right-3 top-3 size-10 rounded-full bg-background/50 backdrop-blur-md hover:bg-background/80"
        >
          <Heart
            className={`size-5 transition-colors ${
              isFavorite ? 'fill-destructive text-destructive' : 'text-foreground'
            }`}
          />
        </Button>
      </div>

      <div className="flex flex-col p-5">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-foreground line-clamp-1">{restaurant.name}</h3>
          <div className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs font-bold text-foreground">
            <Star className="size-3 fill-highlight text-highlight" />
            {restaurant.rating}
          </div>
        </div>
        
        <p className="mb-4 text-sm text-muted-foreground">{restaurant.cuisine}</p>
        
        <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="size-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="h-1 w-1 rounded-full bg-border" />
          <div className="flex items-center gap-1">
            <Bike className="size-4" />
            <span>{restaurant.deliveryFee}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
