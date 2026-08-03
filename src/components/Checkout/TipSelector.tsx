import { motion } from 'framer-motion';
import { MOCK_TIPS } from '@/data/checkoutMockData';
import { cn } from '@/lib/utils';

interface TipSelectorProps {
  selectedTip: number;
  onSelectTip: (tip: number) => void;
}

export function TipSelector({ selectedTip, onSelectTip }: TipSelectorProps) {
  return (
    <div className="flex flex-col gap-3 py-4 border-t border-border/50">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base font-bold text-foreground">Tip your delivery partner</h3>
        <span className="text-xs font-semibold text-primary">100% goes to them</span>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {MOCK_TIPS.map((tip) => {
          const isSelected = selectedTip === tip.value;
          return (
            <motion.button
              key={tip.label}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectTip(tip.value)}
              className={cn(
                "relative overflow-hidden rounded-full border px-4 py-2 text-sm font-bold transition-all",
                isSelected 
                  ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                  : "border-border bg-card text-muted-foreground hover:border-primary/50"
              )}
            >
              <span className="relative z-10">{tip.label}</span>
              {isSelected && (
                <motion.div 
                  layoutId="tip-selection"
                  className="absolute inset-0 bg-primary"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
