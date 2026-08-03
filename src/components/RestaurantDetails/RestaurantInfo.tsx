import { motion } from 'framer-motion';
import { Star, Clock, Bike, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { RESTAURANT_DETAILS } from '@/data/restaurantDetailsMockData';

/**
 * RestaurantInfo — Displays title, stats, and detailed info sections.
 */
export function RestaurantInfo() {
  const data = RESTAURANT_DETAILS;
  
  return (
    <div className="relative z-10 -mt-10 flex flex-col px-4 sm:px-6 max-w-(--container-page) mx-auto w-full">
      {/* Title & Logo */}
      <div className="flex items-end justify-between gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-foreground">{data.name}</h1>
            {data.isVerified && <CheckCircle2 className="size-5 text-primary" />}
          </div>
          <p className="text-muted-foreground font-medium">{data.cuisine}</p>
        </motion.div>
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-2xl border-4 border-background bg-secondary shadow-lg"
        >
          <img src={data.logo} alt="Logo" className="h-full w-full object-cover" />
        </motion.div>
      </div>

      {/* Stats Row */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-6 flex flex-wrap items-center gap-4 text-sm font-semibold"
      >
        <div className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5">
          <Star className="size-4 fill-highlight text-highlight" />
          <span>{data.rating}</span>
          <span className="text-muted-foreground font-medium">({data.reviewCount})</span>
        </div>
        
        <div className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5">
          <Clock className="size-4 text-primary" />
          <span>{data.deliveryTime}</span>
        </div>
        
        <div className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5">
          <Bike className="size-4 text-primary" />
          <span>{data.deliveryFee}</span>
        </div>
      </motion.div>

      {/* Tags */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-4 flex flex-wrap gap-2"
      >
        {data.tags.map(tag => (
          <span key={tag} className="rounded-md bg-primary/10 px-2 py-1 text-xs font-bold text-primary">
            {tag}
          </span>
        ))}
      </motion.div>
      
      {/* Detailed Info Preview */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 flex items-center justify-between rounded-2xl border border-border bg-card p-4 shadow-sm cursor-pointer hover:bg-secondary/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Info className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-foreground">Restaurant Info</span>
            <span className="text-xs text-muted-foreground line-clamp-1">{data.info.address} • {data.info.hours}</span>
          </div>
        </div>
        <ChevronRight className="size-5 text-muted-foreground" />
      </motion.div>
    </div>
  );
}
