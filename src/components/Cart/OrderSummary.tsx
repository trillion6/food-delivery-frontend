import { motion, AnimatePresence } from 'framer-motion';

interface OrderSummaryProps {
  subtotal: number;
  discount: number;
  deliveryFee: number;
  taxes: number;
  grandTotal: number;
}

export function OrderSummary({ subtotal, discount, deliveryFee, taxes, grandTotal }: OrderSummaryProps) {
  return (
    <div className="px-4 py-6 border-t border-border/50 bg-secondary/20">
      <h3 className="font-display text-base font-bold text-foreground mb-4">Bill Summary</h3>
      
      <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5 shadow-sm">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Item Total</span>
          <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
        </div>
        
        <AnimatePresence>
          {discount > 0 && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="flex justify-between text-sm overflow-hidden"
            >
              <span className="text-highlight">Item Discount</span>
              <span className="font-bold text-highlight">-${discount.toFixed(2)}</span>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Delivery Partner Fee</span>
          <span className="font-medium text-foreground">${deliveryFee.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Taxes & Platform Fees</span>
          <span className="font-medium text-foreground">${taxes.toFixed(2)}</span>
        </div>

        <div className="my-2 border-t border-dashed border-border/60" />
        
        <div className="flex justify-between items-center">
          <span className="font-display text-lg font-bold text-foreground">Grand Total</span>
          <div className="relative flex overflow-hidden h-8 items-center">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={grandTotal}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="absolute right-0 font-display text-xl font-extrabold text-foreground"
              >
                ${grandTotal.toFixed(2)}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
