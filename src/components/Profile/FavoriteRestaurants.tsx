import { motion } from 'framer-motion';
import { Star, Clock, Heart } from 'lucide-react';
import { MOCK_FAVORITE_RESTAURANTS } from '@/data/profileMockData';

export function FavoriteRestaurants() {
  return (
    <div className="py-4">
      <div className="px-4 mb-4">
        <h3 className="font-display font-bold text-xl">Favorites</h3>
      </div>
      
      <div className="flex overflow-x-auto gap-4 px-4 pb-4 scrollbar-hide snap-x" style={{ scrollbarWidth: 'none' }}>
        {MOCK_FAVORITE_RESTAURANTS.map((restaurant, i) => (
          <motion.div
            key={restaurant.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative min-w-[260px] snap-center rounded-2xl bg-card border border-border/50 shadow-sm overflow-hidden group cursor-pointer"
          >
            {/* Image */}
            <div className="h-32 w-full overflow-hidden bg-secondary">
              <img src={restaurant.image} alt={restaurant.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Favorite Button */}
            <motion.button 
              whileTap={{ scale: 0.9 }}
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-red-500"
            >
              <Heart className="size-4 fill-red-500" />
            </motion.button>

            {/* Info */}
            <div className="p-4">
              <h4 className="font-display font-bold text-lg leading-tight">{restaurant.name}</h4>
              <p className="text-sm text-muted-foreground">{restaurant.type}</p>
              
              <div className="flex items-center gap-3 mt-3 text-sm font-medium">
                <div className="flex items-center gap-1">
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  <span>{restaurant.rating}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="size-4" />
                  <span>{restaurant.deliveryTime}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
