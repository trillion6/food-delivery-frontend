import { motion } from 'framer-motion';
import { SearchX, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptySearchProps {
  query: string;
  onClear: () => void;
}

export function EmptySearch({ query, onClear }: EmptySearchProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center py-20 px-4 text-center"
    >
      <div className="relative mb-8">
        <motion.div
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="h-32 w-32 rounded-full bg-secondary flex items-center justify-center relative z-10"
        >
          <SearchX className="size-16 text-muted-foreground" />
        </motion.div>
        
        {/* Decorative background blobs */}
        <div className="absolute top-0 right-0 h-16 w-16 bg-primary/20 rounded-full blur-xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 h-20 w-20 bg-blue-500/20 rounded-full blur-xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <h3 className="font-display text-2xl font-bold mb-2">No results found</h3>
      <p className="text-muted-foreground max-w-[250px] mx-auto mb-8">
        We couldn't find anything matching "<span className="text-foreground font-medium">{query}</span>". Let's discover your next favorite meal!
      </p>

      <Button onClick={onClear} className="rounded-full h-12 px-8 font-bold group">
        Explore Categories
        <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
      </Button>
    </motion.div>
  );
}
