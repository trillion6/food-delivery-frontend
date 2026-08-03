import { motion } from 'framer-motion';
import { Gift, ChevronRight } from 'lucide-react';
import { MOCK_PROMOS } from '@/data/trackingMockData';

export function PromoCarousel() {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-display font-bold text-lg px-2">While you wait</h3>
      
      <div className="flex overflow-x-auto gap-4 pb-4 px-2 scrollbar-hide snap-x" style={{ scrollbarWidth: 'none' }}>
        {MOCK_PROMOS.map((promo, idx) => (
          <motion.div 
            key={promo.id}
            whileHover={{ scale: 0.98 }}
            className={`min-w-[280px] snap-center flex flex-col justify-between p-4 rounded-3xl border border-border/50 shadow-sm relative overflow-hidden ${
              idx === 0 ? 'bg-primary text-primary-foreground' : 'bg-card'
            }`}
          >
            {/* Background decoration */}
            <div className="absolute -right-6 -top-6 opacity-10">
              <Gift className="size-32" />
            </div>

            <div className="relative z-10 flex flex-col gap-1">
              <h4 className="font-display font-bold text-lg">{promo.title}</h4>
              <p className={`text-sm ${idx === 0 ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                {promo.subtitle}
              </p>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between">
              {promo.code ? (
                <div className={`text-xs font-mono px-2 py-1 rounded-md font-bold ${idx === 0 ? 'bg-black/20' : 'bg-secondary'}`}>
                  {promo.code}
                </div>
              ) : (
                <div />
              )}
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${idx === 0 ? 'bg-white/20' : 'bg-secondary'}`}>
                <ChevronRight className="size-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
