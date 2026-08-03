import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  setQuantity: (q: number) => void;
}

/**
 * QuantitySelector — Premium animated quantity control.
 */
export function QuantitySelector({ quantity, setQuantity }: QuantitySelectorProps) {
  const handleDec = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };
  
  const handleInc = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="flex items-center justify-center py-6">
      <div className="flex items-center rounded-full bg-secondary/50 p-1 border border-border/50 shadow-inner">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleDec}
          disabled={quantity <= 1}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-sm transition-opacity disabled:opacity-50"
        >
          <Minus className="size-5 text-foreground" />
        </motion.button>
        
        <div className="relative flex w-16 items-center justify-center overflow-hidden">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={quantity}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="absolute font-display text-xl font-bold text-foreground"
            >
              {quantity}
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleInc}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-sm"
        >
          <Plus className="size-5 text-foreground" />
        </motion.button>
      </div>
    </div>
  );
}
