import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface StickyPurchaseBarProps {
  quantity: number;
  totalPrice: number;
}

/**
 * StickyPurchaseBar — Premium animated bottom bar for Add to Cart.
 */
export function StickyPurchaseBar({ quantity, totalPrice }: StickyPurchaseBarProps) {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-safe">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.3 }}
        className="mb-4 mx-4 w-full max-w-2xl bg-background/70 backdrop-blur-xl border border-border/50 p-2 rounded-[2rem] shadow-2xl"
      >
        <Button 
          onClick={() => navigate('/cart')}
          className="relative flex h-[3.5rem] w-full items-center justify-between overflow-hidden rounded-full bg-primary px-6 shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {/* Subtle animated shine */}
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <div className="flex items-center gap-3 relative z-10">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md">
              <ShoppingBag className="size-5" />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-semibold text-white">Add {quantity} to Cart</span>
            </div>
          </div>

          <div className="flex items-center gap-2 relative z-10">
            <span className="font-display text-xl font-bold text-white">${totalPrice.toFixed(2)}</span>
          </div>
        </Button>
      </motion.div>
    </div>
  );
}
