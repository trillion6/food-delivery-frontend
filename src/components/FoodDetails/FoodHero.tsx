import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Heart, Share, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import * as React from 'react';

interface FoodHeroProps {
  images: string[];
}

/**
 * FoodHero — Large immersive gallery with swipeable image carousel.
 * Includes floating glassmorphism controls.
 */
export function FoodHero({ images }: FoodHeroProps) {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isLiked, setIsLiked] = React.useState(false);

  return (
    <div className="relative h-[50vh] min-h-[400px] w-full overflow-hidden bg-secondary">
      {/* Parallax Image Carousel */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 flex transition-transform duration-500"
        animate={{ x: `-${currentIndex * 100}%` }}
      >
        {images.map((img, i) => (
          <div key={i} className="relative h-full w-full shrink-0">
            <img src={img} alt="Food" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          </div>
        ))}
      </motion.div>

      {/* Top Bar Navigation */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 pt-safe">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => navigate(-1)}
          className="h-10 w-10 rounded-full bg-background/50 backdrop-blur-md hover:bg-background/80"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-10 w-10 rounded-full bg-background/50 backdrop-blur-md hover:bg-background/80"
          >
            <Share className="size-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsLiked(!isLiked)}
            className="h-10 w-10 rounded-full bg-background/50 backdrop-blur-md hover:bg-background/80 transition-colors"
          >
            <motion.div whileTap={{ scale: 0.8 }}>
              <Heart className={`size-5 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
            </motion.div>
          </Button>
        </div>
      </div>

      {/* Carousel Indicators & Zoom */}
      {images.length > 1 && (
        <div className="absolute bottom-6 left-0 right-0 z-20 flex items-center justify-between px-6">
          <div className="flex gap-1.5">
            {images.map((_, i) => (
              <div 
                key={i} 
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${i === currentIndex ? 'w-6 bg-white' : 'w-2 bg-white/50'}`} 
              />
            ))}
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 rounded-full bg-background/30 backdrop-blur-md hover:bg-background/50 text-white"
          >
            <Maximize2 className="size-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
