import { motion } from 'framer-motion';
import { Heart, X, Leaf, MessageSquare } from 'lucide-react';
import type { CartItemType } from '@/data/cartMockData';
import { QuantityControl } from './QuantityControl';
import { Button } from '@/components/ui/button';
import * as React from 'react';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onRemove: (id: string) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const [isLiked, setIsLiked] = React.useState(false);
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [instructions, setInstructions] = React.useState(item.specialInstructions || '');

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      className="group relative flex flex-col gap-3 rounded-3xl border border-border bg-card p-3 shadow-sm mb-4"
    >
      <div className="flex gap-4">
        {/* Image */}
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-secondary">
          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
          <div className="absolute left-1.5 top-1.5">
            {item.isVeg ? (
              <div className="flex size-4 items-center justify-center rounded-sm bg-background/90 backdrop-blur-sm">
                <Leaf className="size-2.5 text-green-500" />
              </div>
            ) : (
              <div className="flex size-4 items-center justify-center rounded-sm bg-background/90 backdrop-blur-sm border border-red-500/50">
                <div className="size-1.5 rounded-full bg-red-500" />
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col justify-between py-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col">
              <h3 className="font-display text-sm font-bold leading-tight text-foreground line-clamp-2">
                {item.name}
              </h3>
              <span className="text-[10px] font-medium text-primary mt-0.5">{item.restaurantName}</span>
              {item.customizationString && (
                <span className="mt-1 text-[11px] text-muted-foreground line-clamp-1">{item.customizationString}</span>
              )}
            </div>
            
            <div className="flex flex-col gap-1 shrink-0">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => onRemove(item.id)}
                className="size-6 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
              >
                <X className="size-4" />
              </Button>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="font-display text-base font-bold text-foreground">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
            <QuantityControl 
              quantity={item.quantity} 
              onIncrease={() => onUpdateQuantity(item.id, item.quantity + 1)}
              onDecrease={() => {
                if (item.quantity > 1) {
                  onUpdateQuantity(item.id, item.quantity - 1);
                } else {
                  onRemove(item.id);
                }
              }} 
            />
          </div>
        </div>
      </div>

      {/* Special Instructions & Actions */}
      <div className="flex flex-col gap-2 pt-2 border-t border-border/50">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <MessageSquare className="mr-1.5 size-3.5" />
            {instructions ? 'Edit Instructions' : 'Add Instructions'}
          </Button>

          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            onClick={() => setIsLiked(!isLiked)}
          >
            <motion.div whileTap={{ scale: 0.8 }}>
              <Heart className={`mr-1.5 size-3.5 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
            </motion.div>
            Save for later
          </Button>
        </div>

        <motion.div 
          initial={false}
          animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
          className="overflow-hidden"
        >
          <textarea 
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="Any special requests? (e.g., No onions, extra spicy...)"
            className="w-full rounded-xl bg-secondary/50 border border-border/50 p-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary min-h-[60px] resize-none"
          />
        </motion.div>
        
        {!isExpanded && instructions && (
          <p className="text-[11px] text-muted-foreground italic px-2 pb-1 border-l-2 border-primary/30 ml-1">
            "{instructions}"
          </p>
        )}
      </div>
    </motion.div>
  );
}
