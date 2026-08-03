import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { AddressCard } from './AddressCard';
import { MOCK_ADDRESSES } from '@/data/checkoutMockData';
import { Button } from '@/components/ui/button';

interface Step1AddressProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export function Step1Address({ selectedId, onSelect }: Step1AddressProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-2xl font-bold text-foreground">Delivery Address</h2>
        <p className="text-sm text-muted-foreground">Where should we deliver your order?</p>
      </div>

      <div className="flex flex-col gap-4">
        {MOCK_ADDRESSES.map((addr, idx) => (
          <motion.div
            key={addr.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <AddressCard 
              address={addr}
              isSelected={selectedId === addr.id}
              onSelect={() => onSelect(addr.id)}
            />
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: MOCK_ADDRESSES.length * 0.1 }}
        >
          <Button 
            variant="outline" 
            className="w-full h-16 rounded-3xl border-dashed border-2 hover:bg-secondary/50 hover:border-primary/50 transition-colors"
          >
            <Plus className="mr-2 size-5 text-muted-foreground" />
            <span className="font-semibold text-muted-foreground">Add New Address</span>
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
