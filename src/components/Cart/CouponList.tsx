import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Check } from 'lucide-react';
import type { CouponType } from '@/data/cartMockData';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CouponListProps {
  coupons: CouponType[];
  appliedCouponId: string | null;
  onApply: (id: string) => void;
  onRemove: () => void;
}

export function CouponList({ coupons, appliedCouponId, onApply, onRemove }: CouponListProps) {
  return (
    <div className="px-4 py-4 border-t border-border/50">
      <h3 className="font-display text-base font-bold text-foreground mb-4">Available Offers</h3>
      <div className="flex flex-col gap-3">
        {coupons.map((coupon, i) => (
          <CouponCard 
            key={coupon.id}
            coupon={coupon}
            isApplied={appliedCouponId === coupon.id}
            onToggle={() => appliedCouponId === coupon.id ? onRemove() : onApply(coupon.id)}
            delay={i * 0.1}
          />
        ))}
      </div>
    </div>
  );
}

function CouponCard({ coupon, isApplied, onToggle, delay }: { coupon: CouponType, isApplied: boolean, onToggle: () => void, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={cn(
        "relative flex w-full items-center justify-between rounded-2xl border p-4 overflow-hidden transition-all",
        isApplied ? "border-primary bg-primary/5 shadow-sm" : "border-border bg-card hover:border-primary/30"
      )}
    >
      {/* Decorative dashed line */}
      <div className="absolute left-1/4 top-0 bottom-0 w-px border-l-2 border-dashed border-border/50" />
      
      {/* Left side */}
      <div className="relative z-10 flex w-1/4 flex-col items-center justify-center gap-1">
        <div className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full bg-secondary transition-colors",
          isApplied && "bg-primary text-primary-foreground"
        )}>
          <Tag className="size-5" />
        </div>
      </div>

      {/* Right side */}
      <div className="relative z-10 flex w-3/4 flex-col pl-4 border-l-2 border-transparent">
        <div className="flex items-center justify-between mb-1">
          <span className="font-display text-sm font-bold uppercase tracking-wider text-foreground">{coupon.code}</span>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onToggle}
            className={cn(
              "h-7 px-3 text-xs font-bold rounded-full transition-colors",
              isApplied ? "bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-600" : "bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
            )}
          >
            {isApplied ? 'REMOVE' : 'APPLY'}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground leading-snug">{coupon.description}</p>
        
        {isApplied && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-green-500"
          >
            <Check className="size-3" />
            Code applied successfully
          </motion.div>
        )}
      </div>

      {/* Shine effect when applied */}
      <AnimatePresence>
        {isApplied && (
          <motion.div 
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: "200%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }}
            className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
