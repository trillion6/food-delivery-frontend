import { motion, AnimatePresence } from 'framer-motion';
import { X, Scale, Flame, Clock, Star, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { FavoriteFood } from '@/data/wishlistMockData';

interface CompareDrawerProps {
  selectedFoods: FavoriteFood[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function CompareDrawer({ selectedFoods, onRemove, onClear }: CompareDrawerProps) {
  const isOpen = selectedFoods.length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-x-0 bottom-0 z-50 rounded-t-[2.5rem] bg-background border-t border-border shadow-[0_-10px_40px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-card">
            <div className="flex items-center gap-2">
              <Scale className="size-5 text-primary" />
              <h3 className="font-display font-bold text-lg">Compare ({selectedFoods.length}/3)</h3>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={onClear} className="font-bold">Clear</Button>
            </div>
          </div>

          {/* Table Container */}
          <div className="flex-1 overflow-x-auto p-4 flex gap-4 snap-x pb-8">
            {selectedFoods.map((food, i) => (
              <motion.div
                key={food.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.1 }}
                className="min-w-[240px] snap-center flex flex-col gap-4 bg-secondary/20 rounded-2xl p-4 border border-border/50 relative"
              >
                <button 
                  onClick={() => onRemove(food.id)}
                  className="absolute -top-2 -right-2 h-6 w-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform z-10"
                >
                  <X className="size-3" />
                </button>

                <div className="aspect-[4/3] w-full bg-secondary rounded-xl overflow-hidden shadow-sm">
                  <img src={food.image} alt={food.name} className="h-full w-full object-cover" />
                </div>

                <div className="text-center pb-2 border-b border-border/50">
                  <h4 className="font-bold text-lg leading-tight line-clamp-1">{food.name}</h4>
                  <p className="text-sm text-muted-foreground">{food.restaurant}</p>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-muted-foreground"><DollarSign className="size-4" /> Price</span>
                    <span className="font-bold">{food.price}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-muted-foreground"><Flame className="size-4" /> Calories</span>
                    <span className="font-bold">{food.calories}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-muted-foreground"><Clock className="size-4" /> Prep Time</span>
                    <span className="font-bold">{food.prepTime}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-muted-foreground"><Star className="size-4" /> Rating</span>
                    <span className="font-bold">{food.rating}</span>
                  </div>
                </div>

                <Button className="w-full rounded-xl bg-primary text-primary-foreground font-bold mt-auto h-12">
                  Add to Cart
                </Button>
              </motion.div>
            ))}

            {/* Empty slots */}
            {[...Array(3 - selectedFoods.length)].map((_, i) => (
              <div 
                key={`empty-${i}`} 
                className="min-w-[240px] snap-center flex flex-col items-center justify-center gap-2 bg-secondary/10 rounded-2xl p-4 border-2 border-dashed border-border/50 text-muted-foreground"
              >
                <Scale className="size-8 opacity-20" />
                <span className="text-sm font-bold opacity-50">Add item to compare</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
