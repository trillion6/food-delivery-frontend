import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Wallet, Smartphone, Banknote, CheckCircle2 } from 'lucide-react';
import type { PaymentMethodType } from '@/data/checkoutMockData';
import { cn } from '@/lib/utils';

interface PaymentCardProps {
  method: PaymentMethodType;
  isSelected: boolean;
  onSelect: () => void;
}

const getIcon = (type: string) => {
  switch (type) {
    case 'credit_card': return CreditCard;
    case 'apple_pay': return Smartphone;
    case 'google_pay': return Smartphone;
    case 'upi': return Wallet;
    case 'cash': return Banknote;
    default: return CreditCard;
  }
};

export function PaymentCard({ method, isSelected, onSelect }: PaymentCardProps) {
  const Icon = getIcon(method.type);

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={cn(
        "relative cursor-pointer overflow-hidden rounded-3xl border p-4 transition-all",
        isSelected 
          ? "border-primary bg-primary/5 shadow-sm" 
          : "border-border bg-card hover:border-primary/30"
      )}
    >
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors",
            isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
            method.type === 'apple_pay' && "bg-black text-white"
          )}>
            <Icon className="size-6" />
          </div>

          <div className="flex flex-col">
            <span className="font-display font-bold text-foreground">{method.title}</span>
            <span className="text-xs text-muted-foreground">{method.subtitle}</span>
          </div>
        </div>

        <div className="flex items-center justify-center w-8">
          <AnimatePresence mode="popLayout">
            {isSelected ? (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                <CheckCircle2 className="size-6 text-primary" />
              </motion.div>
            ) : (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="h-5 w-5 rounded-full border-2 border-muted-foreground/30"
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Credit Card Detailed Preview */}
      <AnimatePresence>
        {isSelected && method.type === 'credit_card' && method.cardDetails && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 16 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            className="relative z-10 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-4 text-white shadow-inner"
          >
            {/* Card Decor */}
            <div className="absolute -right-4 -top-10 h-32 w-32 rounded-full bg-white/5 blur-2xl pointer-events-none" />
            <div className="absolute -left-4 -bottom-10 h-32 w-32 rounded-full bg-white/5 blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-4">
              <div className="h-6 w-10 rounded-sm bg-white/20" /> {/* Chip sim */}
              <span className="font-bold tracking-widest opacity-80">VISA</span>
            </div>
            <div className="font-mono text-lg tracking-[0.2em] mb-2">
              •••• •••• •••• {method.cardDetails.last4}
            </div>
            <div className="flex items-center justify-between text-xs opacity-70 font-medium">
              <span>Card Holder</span>
              <span>Expires</span>
            </div>
            <div className="flex items-center justify-between text-sm font-bold">
              <span className="uppercase tracking-wider">JOHN DOE</span>
              <span>{method.cardDetails.expiry}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated selection ring outline */}
      <AnimatePresence>
        {isSelected && (
          <motion.div
            layoutId="payment-selection-ring"
            className="absolute inset-0 rounded-3xl border-2 border-primary pointer-events-none"
            initial={false}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
