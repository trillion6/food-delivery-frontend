import { motion, AnimatePresence } from 'framer-motion';
import { Clock, X } from 'lucide-react';
import * as React from 'react';
import { MOCK_RECENT_SEARCHES } from '@/data/searchMockData';

interface RecentSearchesProps {
  onSelect: (query: string) => void;
}

export function RecentSearches({ onSelect }: RecentSearchesProps) {
  const [searches, setSearches] = React.useState(MOCK_RECENT_SEARCHES);

  const removeSearch = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setSearches(prev => prev.filter((_, i) => i !== index));
  };

  const clearAll = () => setSearches([]);

  if (searches.length === 0) return null;

  return (
    <div className="py-6 px-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-lg">Recent Searches</h3>
        <button onClick={clearAll} className="text-sm font-bold text-primary">Clear All</button>
      </div>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {searches.map((search, i) => (
            <motion.div
              key={search}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, width: 0, padding: 0, margin: 0 }}
              onClick={() => onSelect(search)}
              className="group flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 hover:bg-secondary cursor-pointer transition-colors"
            >
              <Clock className="size-4 text-muted-foreground" />
              <span className="text-sm font-medium">{search}</span>
              <button 
                onClick={(e) => removeSearch(e, i)}
                className="ml-1 rounded-full p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                <X className="size-3" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
