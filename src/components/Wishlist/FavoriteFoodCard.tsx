import { motion } from 'framer-motion';
import { Star, Heart, Plus, Scale } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as React from 'react';
import type { FavoriteFood } from '@/data/wishlistMockData';
import { Button } from '@/components/ui/button';

interface FavoriteFoodCardProps {
  food: FavoriteFood;
  isSelectedForCompare: boolean;
  onToggleCompare: (id: string) => void;
}

export function FavoriteFoodCard({ food, isSelectedForCompare, onToggleCompare }: FavoriteFoodCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/food/1');
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleCompare(food.id);
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={handleClick}
      className={`group flex flex-col rounded-3xl bg-card border transition-all cursor-pointer overflow-hidden ${
        isSelectedForCompare ? 'border-primary shadow-md shadow-primary/10' : 'border-border/50 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="relative aspect-square w-full bg-secondary overflow-hidden">
        <img 
          src={food.image} 
          alt={food.name} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Top actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="flex h-8 w-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-md text-red-500 hover:scale-110 transition-transform">
            <Heart className="size-4 fill-red-500" />
          </button>
          <button 
            onClick={handleCompare}
            className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-transform hover:scale-110 ${
              isSelectedForCompare ? 'bg-primary text-primary-foreground' : 'bg-background/80 text-foreground'
            }`}
          >
            <Scale className="size-4" />
          </button>
        </div>

        {/* Collection Badge */}
        <div className="absolute bottom-3 left-3 bg-black/40 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded-full">
          {food.collection}
        </div>
      </div>

      <div className="p-4 flex flex-col gap-1 flex-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-bold text-base leading-tight line-clamp-2">{food.name}</h3>
          <span className="font-bold text-base">{food.price}</span>
        </div>
        
        <p className="text-sm text-muted-foreground">{food.restaurant}</p>
        
        <div className="mt-auto pt-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-bold text-sm">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            <span>{food.rating}</span>
          </div>
          
          <Button 
            onClick={handleAdd}
            size="sm" 
            className="h-8 rounded-full bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary"
          >
            <Plus className="size-4 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
