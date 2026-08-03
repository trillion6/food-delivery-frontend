import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { MOCK_TRENDING_SEARCHES } from '@/data/searchMockData';

interface TrendingSearchesProps {
  onSelect: (query: string) => void;
}

export function TrendingSearches({ onSelect }: TrendingSearchesProps) {
  return (
    <div className="py-6 px-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="relative">
          <TrendingUp className="size-5 text-primary" />
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-primary rounded-full"
          />
        </div>
        <h3 className="font-display font-bold text-lg">Trending Right Now</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {MOCK_TRENDING_SEARCHES.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 0.98 }}
            onClick={() => onSelect(item.query)}
            className="flex flex-col gap-1 rounded-2xl bg-card border border-border/50 p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden"
          >
            <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-primary/5 pointer-events-none" />
            <span className="font-bold">{item.query}</span>
            <span className="text-xs text-muted-foreground font-medium">{item.count}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
