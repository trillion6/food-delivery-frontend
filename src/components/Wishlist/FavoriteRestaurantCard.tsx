import { motion } from 'framer-motion';
import { Star, Clock, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { FavoriteRestaurant } from '@/data/wishlistMockData';

interface FavoriteRestaurantCardProps {
  restaurant: FavoriteRestaurant;
}

export function FavoriteRestaurantCard({ restaurant }: FavoriteRestaurantCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/restaurant/1');
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={handleClick}
      className="group relative h-[280px] w-full rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all"
    >
      {/* Background Image */}
      <img 
        src={restaurant.coverImage} 
        alt={restaurant.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      
      {/* Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      {/* Top Actions */}
      <div className="absolute top-4 right-4 flex gap-2">
        {restaurant.offer && (
          <div className="bg-primary text-primary-foreground font-bold text-xs px-3 py-1.5 rounded-full shadow-lg">
            {restaurant.offer}
          </div>
        )}
        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-background/30 backdrop-blur-md text-red-500 hover:scale-110 transition-transform">
          <Heart className="size-4 fill-red-500" />
        </button>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 flex gap-4 items-end">
        {/* Logo */}
        <div className="h-16 w-16 shrink-0 rounded-2xl bg-white p-1 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
          <img src={restaurant.logo} alt="Logo" className="h-full w-full rounded-xl object-cover" />
        </div>

        {/* Text Info */}
        <div className="flex-1 pb-1">
          <h3 className="font-display font-bold text-2xl text-white leading-tight mb-1">{restaurant.name}</h3>
          <p className="text-white/80 text-sm font-medium mb-2">{restaurant.cuisine}</p>
          
          <div className="flex items-center gap-4 text-sm font-bold text-white">
            <div className="flex items-center gap-1.5">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              <span>{restaurant.rating}</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/80">
              <Clock className="size-4" />
              <span>{restaurant.deliveryTime}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
