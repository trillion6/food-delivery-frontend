import { motion } from 'framer-motion';
import { Star, Clock, Heart, ShieldCheck, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as React from 'react';
import type { SearchResult } from '@/data/searchMockData';
import { Button } from '@/components/ui/button';

interface SearchCardProps {
  result: SearchResult;
}

export function SearchCard({ result }: SearchCardProps) {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = React.useState(false);

  const handleClick = () => {
    if (result.type === 'restaurant') {
      navigate('/restaurant/1'); // Using mock ID 1 for now
    } else {
      navigate('/food/1'); // Using mock ID 1 for now
    }
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Add to cart animation could go here
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={handleClick}
      className="group flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden"
    >
      {/* Image Section */}
      <div className="relative h-40 sm:h-32 w-full sm:w-32 shrink-0 rounded-xl overflow-hidden bg-secondary">
        <img 
          src={result.image} 
          alt={result.name} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {result.hasOffer && (
          <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-md">
            {result.offerText || 'Offer'}
          </div>
        )}

        <button 
          onClick={handleFavorite}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-background/80 backdrop-blur-md text-foreground transition-transform hover:scale-110"
        >
          <Heart className={`size-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col justify-between py-1">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-bold text-lg leading-tight line-clamp-1">{result.name}</h3>
            {result.isVerified && <ShieldCheck className="size-4 text-primary shrink-0" />}
          </div>
          
          <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{result.description}</p>
        </div>

        <div className="flex items-center flex-wrap gap-x-4 gap-y-2 mt-3 text-sm font-medium">
          <div className="flex items-center gap-1">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            <span>{result.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="size-4" />
            <span>{result.deliveryTime}</span>
          </div>
          {result.priceLevel && (
            <div className="text-muted-foreground">
              {result.priceLevel}
            </div>
          )}
        </div>

        {/* Footer Row */}
        <div className="flex items-center justify-between mt-3">
          <span className="text-sm text-muted-foreground">{result.distance}</span>
          
          {result.price ? (
            <div className="flex items-center gap-3">
              <span className="font-bold text-lg">{result.price}</span>
              <Button onClick={handleAdd} size="sm" className="h-8 w-8 rounded-full p-0">
                <Plus className="size-4" />
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
