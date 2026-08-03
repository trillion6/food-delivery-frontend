import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Using a static local mock array for add-ons as per instructions
const ADD_ONS = [
  { id: 'ao1', name: 'Cold Drink', price: 2.50, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200' },
  { id: 'ao2', name: 'French Fries', price: 4.00, image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=200' },
  { id: 'ao3', name: 'Garlic Bread', price: 3.50, image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=200' },
  { id: 'ao4', name: 'Ice Cream', price: 5.00, image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=200' },
];

export function RecommendedAddOns() {
  return (
    <div className="py-4">
      <div className="px-4 mb-3">
        <h3 className="font-display text-base font-bold text-foreground">Complete your meal</h3>
      </div>

      <div className="flex w-full gap-3 overflow-x-auto px-4 pb-4 scrollbar-hide">
        {ADD_ONS.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1 }}
            className="flex w-32 shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="h-20 w-full rounded-xl overflow-hidden bg-secondary mb-2">
              <motion.img 
                whileHover={{ scale: 1.1 }}
                src={item.image} 
                alt={item.name} 
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col flex-1 justify-between">
              <span className="text-xs font-bold leading-tight line-clamp-1">{item.name}</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs font-semibold text-muted-foreground">+${item.price.toFixed(2)}</span>
                <Button variant="secondary" size="icon" className="size-6 rounded-full hover:bg-primary hover:text-primary-foreground">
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
