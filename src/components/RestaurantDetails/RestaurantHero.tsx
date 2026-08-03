import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import * as React from 'react';

interface RestaurantHeroProps {
  coverImage: string;
  scrollY: import('framer-motion').MotionValue<number>;
}

/**
 * RestaurantHero — Large parallax cover image with glass top controls.
 */
export function RestaurantHero({ coverImage, scrollY }: RestaurantHeroProps) {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = React.useState(false);

  // Parallax calculations
  const y = scrollY.get() * 0.4;
  const opacity = 1 - scrollY.get() / 400;
  
  // Header background opacity based on scroll
  const headerBgOpacity = Math.min(1, scrollY.get() / 300);

  return (
    <div className="relative h-72 sm:h-80 md:h-96 w-full overflow-hidden bg-black">
      {/* Parallax Image */}
      <motion.div
        className="absolute inset-0 origin-top"
        style={{ y, opacity, scale: scrollY.get() < 0 ? 1 - scrollY.get() / 500 : 1 }}
      >
        <img src={coverImage} alt="Restaurant Cover" className="h-full w-full object-cover" />
        
        {/* Gradients for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent opacity-60" />
      </motion.div>

      {/* Floating Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 h-32 w-full max-w-2xl bg-primary/30 blur-[100px] rounded-full" />

      {/* Sticky Top Controls */}
      <motion.div 
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-4 sm:px-6 transition-colors duration-300"
        style={{ backgroundColor: `rgba(var(--background), ${headerBgOpacity})`, backdropFilter: headerBgOpacity > 0.1 ? 'blur(12px)' : 'none' }}
      >
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => navigate(-1)}
          className="size-10 rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white/30 dark:bg-black/40 dark:hover:bg-black/60"
        >
          <ArrowLeft className="size-5" />
        </Button>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="size-10 rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white/30 dark:bg-black/40 dark:hover:bg-black/60"
          >
            <Share2 className="size-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsFavorite(!isFavorite)}
            className="size-10 rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white/30 dark:bg-black/40 dark:hover:bg-black/60"
          >
            <Heart className={`size-5 transition-colors ${isFavorite ? 'fill-destructive text-destructive' : ''}`} />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
