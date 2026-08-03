import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import * as React from 'react';

interface SearchBarProps {
  query: string;
  setQuery: (q: string) => void;
}

export function SearchBar({ query, setQuery }: SearchBarProps) {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <div className="px-4 py-3 bg-background">
      <motion.div 
        animate={{ 
          boxShadow: isFocused ? '0 4px 20px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.05)',
          scale: isFocused ? 1.02 : 1
        }}
        className="relative flex items-center bg-secondary rounded-2xl h-12 px-4 transition-colors border border-transparent focus-within:border-primary/20"
      >
        <Search className={`size-5 transition-colors ${isFocused ? 'text-primary' : 'text-muted-foreground'}`} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search notifications..."
          className="flex-1 bg-transparent border-none outline-none px-3 font-medium text-foreground placeholder:text-muted-foreground"
        />
        {query && (
          <button 
            onClick={() => setQuery('')}
            className="flex items-center justify-center h-6 w-6 rounded-full bg-foreground/10 text-foreground hover:bg-foreground/20 transition-colors"
          >
            <X className="size-3" />
          </button>
        )}
      </motion.div>
    </div>
  );
}
