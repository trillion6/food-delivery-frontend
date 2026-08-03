import { motion } from 'framer-motion';
import { CreditCard, Wallet, Plus } from 'lucide-react';
import { MOCK_PAYMENT_METHODS } from '@/data/profileMockData';

const BRAND_STYLES: Record<string, string> = {
  visa: 'from-blue-600 to-blue-800 text-white',
  mastercard: 'from-orange-500 to-red-600 text-white',
  apple: 'from-zinc-800 to-black text-white dark:from-zinc-200 dark:to-zinc-400 dark:text-black',
};

export function PaymentMethods() {
  return (
    <div className="py-4">
      <div className="px-4 mb-4">
        <h3 className="font-display font-bold text-xl">Payment Methods</h3>
      </div>

      <div className="flex overflow-x-auto gap-4 px-4 pb-4 scrollbar-hide snap-x" style={{ scrollbarWidth: 'none' }}>
        
        {/* Add New Button */}
        <motion.button
          whileHover={{ scale: 0.98 }}
          whileTap={{ scale: 0.95 }}
          className="min-w-[120px] snap-center flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border/80 bg-secondary/30 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
            <Plus className="size-5" />
          </div>
          <span className="text-sm font-medium">Add New</span>
        </motion.button>

        {MOCK_PAYMENT_METHODS.map((method, i) => {
          const bgStyle = BRAND_STYLES[method.brand] || 'from-zinc-700 to-zinc-900 text-white';
          
          return (
            <motion.div
              key={method.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 0.98 }}
              className={`relative min-w-[200px] h-[120px] snap-center rounded-2xl bg-gradient-to-br p-4 shadow-lg ${bgStyle} overflow-hidden cursor-pointer`}
            >
              {/* Glass shine */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
              
              {/* Decorative circle */}
              <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-white/10 blur-xl pointer-events-none" />

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-sm tracking-wide opacity-90">{method.type}</span>
                  {method.brand === 'apple' ? (
                    <Wallet className="size-5 opacity-90" />
                  ) : (
                    <CreditCard className="size-5 opacity-90" />
                  )}
                </div>
                
                {method.last4 && (
                  <div className="flex items-center gap-2 font-mono tracking-widest text-lg opacity-90">
                    <span>••••</span>
                    <span>{method.last4}</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
