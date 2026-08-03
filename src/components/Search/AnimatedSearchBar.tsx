import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mic, Camera, X } from 'lucide-react';
import * as React from 'react';
import { Button } from '@/components/ui/button';

interface AnimatedSearchBarProps {
  query: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
  onVoiceClick: () => void;
  onCameraClick: () => void;
  isFocused: boolean;
  setIsFocused: (focused: boolean) => void;
}

const PLACEHOLDERS = ["Search 'Pizza'", "Search 'Healthy'", "Search 'Sushi'", "Ask me anything..."];

export function AnimatedSearchBar({
  query,
  onChange,
  onClear,
  onVoiceClick,
  onCameraClick,
  isFocused,
  setIsFocused
}: AnimatedSearchBarProps) {
  const [placeholderIndex, setPlaceholderIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (isFocused || query) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isFocused, query]);

  return (
    <motion.div
      layout
      className={`relative mx-4 z-30 transition-all duration-300 ${
        isFocused ? 'scale-[1.02] -translate-y-2' : ''
      }`}
    >
      <div 
        className={`relative flex items-center overflow-hidden rounded-2xl border bg-background/80 backdrop-blur-xl transition-shadow duration-300 ${
          isFocused ? 'border-primary/50 shadow-[0_0_0_4px_rgba(var(--primary),0.1)]' : 'border-border shadow-sm'
        }`}
      >
        <div className="pl-4 pr-2 text-muted-foreground">
          <Search className="size-5" />
        </div>

        <div className="relative flex-1 flex items-center h-14">
          <AnimatePresence>
            {!query && !isFocused && (
              <motion.div
                key={placeholderIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute inset-0 flex items-center text-muted-foreground pointer-events-none"
              >
                {PLACEHOLDERS[placeholderIndex]}
              </motion.div>
            )}
          </AnimatePresence>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={isFocused ? 'Type something...' : ''}
            className="h-full w-full bg-transparent outline-none text-foreground font-medium placeholder:text-muted-foreground"
          />
        </div>

        <div className="flex items-center pr-2">
          <AnimatePresence mode="wait">
            {query ? (
              <motion.div
                key="clear"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <Button variant="ghost" size="icon" onClick={onClear} className="rounded-full h-10 w-10 text-muted-foreground hover:text-foreground">
                  <X className="size-5" />
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="actions"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-1"
              >
                <Button variant="ghost" size="icon" onClick={onVoiceClick} className="rounded-full h-10 w-10 text-muted-foreground hover:text-primary">
                  <Mic className="size-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={onCameraClick} className="rounded-full h-10 w-10 text-muted-foreground hover:text-primary">
                  <Camera className="size-5" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
