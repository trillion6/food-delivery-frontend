import { motion } from 'framer-motion';
import type { AddOn } from '@/data/foodDetailsMockData';

interface RelatedFoodsProps {
  relatedFoods: AddOn[]; // Reusing AddOn type for simplicity in mock
}

/**
 * RelatedFoods — Horizontal carousel for similar items.
 */
export function RelatedFoods({ relatedFoods }: RelatedFoodsProps) {
  if (!relatedFoods || relatedFoods.length === 0) return null;

  return (
    <div className="flex flex-col gap-4 py-6 border-t border-border/50 bg-secondary/20">
      <div className="px-6">
        <h3 className="font-display text-lg font-bold text-foreground">You might also like</h3>
      </div>

      <div className="flex w-full gap-4 overflow-x-auto px-6 pb-4 scrollbar-hide">
        {relatedFoods.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1 }}
            className="flex w-48 shrink-0 gap-3 rounded-2xl bg-card p-2 border border-border shadow-sm cursor-pointer hover:border-primary/50 transition-colors"
          >
            <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-secondary">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-sm font-bold leading-tight line-clamp-2">{item.name}</span>
              <span className="text-sm font-semibold text-primary mt-1">${item.price.toFixed(2)}</span>
            </div>
          </motion.div>
        ))}
        <div className="w-2 shrink-0 sm:w-4" />
      </div>
    </div>
  );
}
