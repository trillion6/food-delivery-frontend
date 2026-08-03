import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { AddOn } from '@/data/foodDetailsMockData';
import { Button } from '@/components/ui/button';

interface AddOnCarouselProps {
  addOns: AddOn[];
}

/**
 * AddOnCarousel — Horizontal cards for recommended add-ons.
 */
export function AddOnCarousel({ addOns }: AddOnCarouselProps) {
  if (!addOns || addOns.length === 0) return null;

  return (
    <div className="flex flex-col gap-4 py-6 border-t border-border/50">
      <div className="px-6">
        <h3 className="font-display text-lg font-bold text-foreground">Recommended Add-ons</h3>
        <p className="text-sm text-muted-foreground">Perfect pairings for your meal</p>
      </div>

      <div className="flex w-full gap-4 overflow-x-auto px-6 pb-4 scrollbar-hide">
        {addOns.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1 }}
            className="flex w-36 shrink-0 flex-col overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="h-28 w-full bg-secondary overflow-hidden">
              <motion.img 
                whileHover={{ scale: 1.1 }}
                src={item.image} 
                alt={item.name} 
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col p-3 flex-1 justify-between">
              <span className="text-sm font-bold leading-tight">{item.name}</span>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm font-semibold text-muted-foreground">+${item.price.toFixed(2)}</span>
                <Button variant="secondary" size="icon" className="size-6 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Plus className="size-3" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
        <div className="w-2 shrink-0 sm:w-4" />
      </div>
    </div>
  );
}
