import { motion } from 'framer-motion';
import { Copy, Ticket, Bike } from 'lucide-react';
import { SPECIAL_OFFERS } from '@/data/homeMockData';
import { Button } from '@/components/ui/button';

const icons = {
  Ticket: Ticket,
  Bike: Bike,
};

/**
 * OfferCardsSection — Horizontal list of coupon cards with gradient backgrounds.
 */
export function OfferCardsSection() {
  return (
    <div className="flex w-full gap-4 overflow-x-auto px-4 pb-8 scrollbar-hide sm:px-6">
      {SPECIAL_OFFERS.map((offer) => {
        const Icon = icons[offer.icon as keyof typeof icons] || Ticket;
        
        return (
          <motion.div
            key={offer.id}
            whileHover={{ y: -5 }}
            className={`group relative flex w-72 shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${offer.gradient} p-6 text-white shadow-lg`}
          >
            {/* Animated Shine Effect */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            {/* Floating Background Icon */}
            <Icon className="absolute -right-4 -top-4 size-32 opacity-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />

            <div className="relative z-10 flex flex-col gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md">
                <Icon className="size-5 text-white" />
              </div>
              <h3 className="mt-2 font-display text-xl font-bold">{offer.title}</h3>
              <p className="text-sm text-white/80">{offer.description}</p>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between rounded-xl border border-white/20 bg-white/10 p-1 backdrop-blur-md">
              <span className="ml-3 font-mono text-sm font-bold tracking-wider">{offer.code}</span>
              <Button size="sm" variant="secondary" className="h-8 rounded-lg px-3 bg-white text-black hover:bg-white/90">
                <Copy className="mr-1.5 size-3" /> Copy
              </Button>
            </div>
          </motion.div>
        );
      })}
      
      <div className="w-4 shrink-0 sm:w-6" />
    </div>
  );
}
