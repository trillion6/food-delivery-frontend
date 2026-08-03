import { motion } from 'framer-motion';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * FloatingCart — Sticky glassmorphism bottom bar for cart preview.
 */
export function FloatingCart() {
  // Normally this would come from a global Cart context
  const itemsCount = 3;
  const totalPrice = 45.47;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-safe">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.8 }}
        className="mb-4 mx-4 w-full max-w-2xl"
      >
        <Button 
          className="relative flex h-16 w-full items-center justify-between overflow-hidden rounded-full bg-primary px-6 shadow-xl shadow-primary/30 transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {/* Subtle animated shine */}
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <div className="flex items-center gap-3 relative z-10">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md">
              <ShoppingBag className="size-5" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-xs font-bold uppercase tracking-wider text-white/80">View Cart</span>
              <span className="font-semibold text-white">{itemsCount} items</span>
            </div>
          </div>

          <div className="flex items-center gap-2 relative z-10">
            <span className="font-display text-xl font-bold text-white">${totalPrice.toFixed(2)}</span>
            <ChevronRight className="size-5 text-white/80" />
          </div>
        </Button>
      </motion.div>
    </div>
  );
}
