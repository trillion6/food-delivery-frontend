import { motion } from 'framer-motion';
import { Heart, FolderHeart } from 'lucide-react';

interface WishlistHeaderProps {
  totalItems: number;
  totalCollections: number;
}

export function WishlistHeader({ totalItems, totalCollections }: WishlistHeaderProps) {
  return (
    <div className="relative pt-20 pb-8 px-6 overflow-hidden bg-background">
      {/* Premium Background Gradients & Blurs */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/30 pointer-events-none" />
      <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-primary/20 blur-[80px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-purple-500/20 blur-[60px] pointer-events-none -translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 flex flex-col gap-6">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl font-bold tracking-tight mb-2"
          >
            Your Library
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground"
          >
            A curated collection of your favorite foods and spots.
          </motion.p>
        </div>

        {/* Animated Statistics */}
        <div className="flex gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="flex-1 rounded-2xl bg-card border border-border/50 p-4 shadow-sm backdrop-blur-md flex items-center gap-4"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
              <Heart className="size-6 fill-red-500" />
            </div>
            <div>
              <span className="block text-2xl font-bold font-display">{totalItems}</span>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Saved Items</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="flex-1 rounded-2xl bg-card border border-border/50 p-4 shadow-sm backdrop-blur-md flex items-center gap-4"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <FolderHeart className="size-6" />
            </div>
            <div>
              <span className="block text-2xl font-bold font-display">{totalCollections}</span>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Collections</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
