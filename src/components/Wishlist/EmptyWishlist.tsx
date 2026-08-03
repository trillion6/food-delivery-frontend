import { motion } from 'framer-motion';
import { HeartCrack } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function EmptyWishlist() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 20 }}
        className="h-32 w-32 rounded-full bg-secondary/50 flex items-center justify-center mb-8 relative"
      >
        <HeartCrack className="size-16 text-muted-foreground" />
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 h-6 w-6 rounded-full bg-primary/20 animate-pulse" />
        <div className="absolute bottom-4 left-0 h-4 w-4 rounded-full bg-purple-500/20 animate-pulse delay-150" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-display font-bold text-2xl mb-3"
      >
        Nothing saved yet
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground mb-8 max-w-[280px]"
      >
        Start building your dream food collection. Tap the heart icon on your favorite items.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Button className="h-14 px-8 rounded-full font-bold text-lg shadow-xl shadow-primary/20">
          Explore Restaurants
        </Button>
      </motion.div>
    </div>
  );
}
