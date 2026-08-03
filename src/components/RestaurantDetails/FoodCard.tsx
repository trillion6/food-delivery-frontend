import { motion } from 'framer-motion';
import { Plus, Flame, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: string;
  prepTime: string;
  rating: number;
  tags: string[];
  image: string;
  isVeg: boolean;
  spicyLevel: number;
  hasCustomization: boolean;
}

interface FoodCardProps {
  food: FoodItem;
  featured?: boolean;
}

/**
 * FoodCard — Premium menu item card with zoom, tags, and animated add button.
 */
export function FoodCard({ food, featured = false }: FoodCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      onClick={() => navigate(`/food/${food.id}`)}
      whileHover={{ y: -4 }}
      className={`group relative flex cursor-pointer overflow-hidden rounded-2xl bg-card shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5 dark:border dark:border-border dark:shadow-none dark:hover:border-white/10 ${
        featured ? 'flex-col w-72 shrink-0' : 'flex-row w-full p-3 gap-4'
      }`}
    >
      {/* Image Section */}
      <div className={`relative overflow-hidden bg-secondary ${featured ? 'h-48 w-full' : 'h-28 w-28 shrink-0 rounded-xl'}`}>
        <motion.img
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4 }}
          src={food.image}
          alt={food.name}
          className="h-full w-full object-cover"
        />
        
        {/* Badges on Image */}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {food.tags.slice(0, 1).map(tag => (
            <span key={tag} className="rounded-md bg-background/90 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-primary backdrop-blur-md">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className={`flex flex-col justify-between ${featured ? 'p-4' : 'flex-1 py-1 pr-1'}`}>
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-display font-bold text-foreground line-clamp-2 ${featured ? 'text-lg' : 'text-base'}`}>
              {food.name}
            </h3>
            <div className="flex shrink-0 items-center gap-1">
              {food.isVeg ? (
                <Leaf className="size-3 text-green-500" />
              ) : (
                <div className="size-3 rounded-sm border border-red-500 flex items-center justify-center">
                  <div className="size-1.5 rounded-full bg-red-500" />
                </div>
              )}
              {Array.from({ length: food.spicyLevel }).map((_, i) => (
                <Flame key={i} className="size-3 text-orange-500" />
              ))}
            </div>
          </div>
          
          <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{food.description}</p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold text-foreground">
              ${food.price.toFixed(2)}
            </span>
            {food.hasCustomization && (
              <span className="text-[10px] text-muted-foreground font-medium">Customizable</span>
            )}
          </div>
          
          <Button 
            variant="primary" 
            size="icon" 
            className="size-9 rounded-full shadow-md shadow-primary/20 transition-transform group-hover:scale-110 active:scale-95"
            onClick={(e) => {
              e.stopPropagation();
              // Add to cart logic would go here
            }}
          >
            <Plus className="size-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
