import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Check} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import * as React from 'react';

interface PromoCodeProps {
  appliedCode: string | null;
  onApply: (code: string) => void;
  onRemove: () => void;
}

export function PromoCode({ appliedCode, onApply, onRemove }: PromoCodeProps) {
  const [input, setInput] = React.useState('');
  const [error, setError] = React.useState('');
  const [isFocused, setIsFocused] = React.useState(false);

  const handleApply = () => {
    if (!input.trim()) return;
    if (input.toUpperCase() === 'INVALID') {
      setError('Invalid promo code. Try WELCOME50');
      // Shake animation trigger can go here via state
      return;
    }
    setError('');
    onApply(input.toUpperCase());
    setInput('');
  };

  return (
    <div className="flex flex-col gap-3 pt-6 border-t border-border/50">
      <h3 className="font-display text-base font-bold text-foreground">Promo Code</h3>
      
      <AnimatePresence mode="wait">
        {appliedCode ? (
          <motion.div
            key="applied"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative flex items-center justify-between rounded-2xl border-2 border-green-500/50 bg-green-500/10 p-3 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]" />
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500 text-white">
                <Check className="size-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-foreground">{appliedCode}</span>
                <span className="text-xs text-green-600 font-semibold">Code applied successfully!</span>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onRemove}
              className="relative z-10 text-destructive hover:bg-destructive/10 rounded-full h-8 px-3 text-xs font-bold"
            >
              REMOVE
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col gap-2"
          >
            <div className={cn(
              "flex items-center rounded-2xl border bg-card p-1.5 transition-all",
              isFocused ? "border-primary ring-2 ring-primary/20" : "border-border",
              error ? "border-destructive ring-destructive/20" : ""
            )}>
              <div className="pl-3 pr-2 text-muted-foreground">
                <Tag className="size-4" />
              </div>
              <input 
                type="text" 
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError('');
                }}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Enter promo code"
                className="flex-1 bg-transparent text-sm font-medium uppercase outline-none placeholder:normal-case placeholder:font-normal"
              />
              <Button 
                size="sm" 
                onClick={handleApply}
                disabled={!input.trim()}
                className="rounded-xl h-9 px-4 font-bold"
              >
                APPLY
              </Button>
            </div>
            {error && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs font-semibold text-destructive px-1"
              >
                {error}
              </motion.span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
