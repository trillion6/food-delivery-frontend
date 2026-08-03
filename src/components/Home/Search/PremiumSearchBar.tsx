import { motion } from 'framer-motion';
import { Search, Mic, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import * as React from 'react';

/**
 * PremiumSearchBar — Glassmorphism search bar with focus expansion and typing placeholder.
 */
export function PremiumSearchBar() {
  const [isFocused, setIsFocused] = React.useState(false);
  
  // Typing animation for placeholder
  const placeholders = ["Search 'Pizza'", "Search 'Sushi'", "Search 'Healthy'", "What are you craving?"];
  const [placeholderIndex, setPlaceholderIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [placeholders.length]);

  return (
    <div className="relative px-4 sm:px-6 -mt-8 z-20 mx-auto w-full max-w-2xl">
      <motion.div
        animate={{ 
          scale: isFocused ? 1.02 : 1,
          y: isFocused ? -2 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={cn(
          "relative flex items-center overflow-hidden rounded-2xl border bg-card/80 p-2 shadow-lg backdrop-blur-xl transition-colors duration-300",
          isFocused ? "border-primary shadow-primary/20" : "border-white/20 dark:border-white/10 shadow-black/5"
        )}
      >
        <Search className="ml-3 size-5 text-muted-foreground" />
        
        <Input
          type="text"
          placeholder={placeholders[placeholderIndex]}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="border-none bg-transparent px-4 text-base shadow-none focus-visible:ring-0 placeholder:transition-opacity placeholder:duration-500"
        />
        
        <div className="flex items-center gap-1 pr-1">
          <Button variant="ghost" size="icon" className="size-10 rounded-xl text-muted-foreground hover:bg-secondary">
            <Mic className="size-5" />
          </Button>
          <div className="h-6 w-px bg-border mx-1"></div>
          <Button variant="ghost" size="icon" className="size-10 rounded-xl text-muted-foreground hover:bg-secondary hover:text-primary">
            <SlidersHorizontal className="size-5" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
