import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownUp, Check } from 'lucide-react';
import * as React from 'react';

const SORT_OPTIONS = ['Recently Saved', 'Highest Rated', 'Lowest Price', 'Most Popular', 'Alphabetical'];

export function WishlistSort() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeSort, setActiveSort] = React.useState('Recently Saved');

  return (
    <div className="relative px-4 py-2 flex justify-end">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowDownUp className="size-4" />
        {activeSort}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/20"
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute right-4 top-10 z-50 w-48 rounded-xl bg-card border border-border shadow-xl overflow-hidden"
            >
              {SORT_OPTIONS.map(option => (
                <button
                  key={option}
                  onClick={() => {
                    setActiveSort(option);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm text-left hover:bg-secondary transition-colors"
                >
                  <span className={activeSort === option ? 'font-bold' : 'font-medium'}>{option}</span>
                  {activeSort === option && <Check className="size-4 text-primary" />}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
