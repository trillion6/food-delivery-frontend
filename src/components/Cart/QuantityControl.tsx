import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

interface QuantityControlProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export function QuantityControl({ quantity, onIncrease, onDecrease }: QuantityControlProps) {
  return (
    <div className="flex items-center rounded-full bg-secondary/50 p-1 border border-border/50">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onDecrease}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-background shadow-sm transition-colors hover:bg-muted"
      >
        <Minus className="size-3.5 text-foreground" />
      </motion.button>
      
      <div className="relative flex w-8 items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={quantity}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 10, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute font-display text-sm font-bold text-foreground"
          >
            {quantity}
          </motion.span>
        </AnimatePresence>
      </div>

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onIncrease}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-background shadow-sm transition-colors hover:bg-muted"
      >
        <Plus className="size-3.5 text-foreground" />
      </motion.button>
    </div>
  );
}
