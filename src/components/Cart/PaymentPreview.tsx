import { motion } from 'framer-motion';
import { CreditCard, ChevronRight } from 'lucide-react';

export function PaymentPreview() {
  return (
    <div className="px-4 py-4 border-t border-border/50">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-base font-bold text-foreground">Payment Method</h3>
      </div>
      
      <motion.button 
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className="flex w-full items-center justify-between rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
            <CreditCard className="size-5" />
          </div>
          <div className="flex flex-col items-start">
            <span className="font-bold text-foreground">Apple Pay</span>
            <span className="text-xs text-muted-foreground">Default Method</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
          <span className="text-xs font-semibold">Change</span>
          <ChevronRight className="size-4" />
        </div>
      </motion.button>
    </div>
  );
}
