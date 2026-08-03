import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface StickyCheckoutBarProps {
  totalItems: number;
  grandTotal: number;
}

export function StickyCheckoutBar({ totalItems, grandTotal }: StickyCheckoutBarProps) {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-safe">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.3 }}
        className="mb-4 mx-4 w-full max-w-2xl bg-background/80 backdrop-blur-xl border border-border/50 p-2 rounded-[2rem] shadow-2xl"
      >
        <Button 
          onClick={() => navigate('/checkout')}
          className="relative flex h-[3.5rem] w-full items-center justify-between overflow-hidden rounded-full bg-primary px-6 shadow-lg shadow-primary/30 transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {/* Subtle animated shine */}
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <div className="flex flex-col items-start relative z-10">
            <span className="text-xs font-bold uppercase tracking-wider text-white/80">{totalItems} items</span>
            <span className="font-display text-xl font-extrabold text-white">${grandTotal.toFixed(2)}</span>
          </div>

          <div className="flex items-center gap-2 relative z-10">
            <span className="font-semibold text-white">Proceed to Checkout</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
              <ArrowRight className="size-4 text-white" />
            </div>
          </div>
        </Button>
      </motion.div>
    </div>
  );
}
