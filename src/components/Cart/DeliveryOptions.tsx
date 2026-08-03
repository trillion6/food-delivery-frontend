import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { DeliveryOptionType } from '@/data/cartMockData';
import { cn } from '@/lib/utils';

interface DeliveryOptionsProps {
  options: DeliveryOptionType[];
  selectedOptionId: string;
  onSelect: (id: string) => void;
}

export function DeliveryOptions({ options, selectedOptionId, onSelect }: DeliveryOptionsProps) {
  return (
    <div className="px-4 py-4 border-t border-border/50">
      <h3 className="font-display text-base font-bold text-foreground mb-4">Delivery Options</h3>
      <div className="flex flex-col gap-3">
        {options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          return (
            <motion.button
              key={option.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(option.id)}
              className={cn(
                "relative flex w-full flex-col gap-2 rounded-2xl border p-4 text-left transition-colors",
                isSelected ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/30"
              )}
            >
              <div className="flex items-start justify-between">
                <div className="flex flex-col">
                  <span className="font-bold text-foreground">{option.name}</span>
                  <span className="text-sm font-medium text-primary">{option.eta}</span>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="font-display text-sm font-extrabold">
                    {option.cost === 0 ? 'Free' : `+$${option.cost.toFixed(2)}`}
                  </span>
                  <div className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
                    isSelected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30 bg-background"
                  )}>
                    {isSelected && <Check className="size-3" strokeWidth={3} />}
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{option.description}</p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
