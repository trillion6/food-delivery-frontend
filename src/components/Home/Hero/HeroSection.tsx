import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedGradient } from '@/components/Background/AnimatedGradient';
import { FloatingBlobs } from '@/components/Background/FloatingBlobs';

/**
 * HeroSection — Premium hero with animated gradient, blobs, and floating imagery.
 */
export function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 100]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <div className="relative overflow-hidden rounded-b-[3rem] bg-card pb-16 pt-32 shadow-sm">
      {/* Backgrounds */}
      <AnimatedGradient className="opacity-50" />
      <FloatingBlobs className="opacity-70" />

      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 mx-auto flex max-w-(--container-page) flex-col items-center px-4 text-center sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
          </span>
          Free delivery on your first order
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="mb-6 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl"
        >
          Premium food, <br className="hidden sm:block" />
          <span className="text-primary">delivered fast.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="mb-8 max-w-md text-lg text-muted-foreground"
        >
          Discover the best local restaurants and exclusive menus curated just for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        >
          <Button variant="primary" size="lg" className="rounded-full shadow-lg shadow-primary/30">
            Explore Menus <ArrowRight className="ml-2 size-5" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
