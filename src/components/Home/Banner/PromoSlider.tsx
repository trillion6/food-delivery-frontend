import { motion, AnimatePresence } from 'framer-motion';
import * as React from 'react';
import { PROMO_BANNERS } from '@/data/homeMockData';

/**
 * PromoSlider — Premium auto-sliding banners with indicators.
 */
export function PromoSlider() {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  // Auto slide
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-4 mt-8 overflow-hidden rounded-3xl sm:mx-6">
      <div className="relative h-48 w-full sm:h-56">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`absolute inset-0 bg-gradient-to-r ${PROMO_BANNERS[currentIndex].gradient} p-6 sm:p-8 flex items-center justify-between`}
          >
            <div className="z-10 flex flex-col justify-center">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-2 text-sm font-semibold uppercase tracking-wider text-white/80"
              >
                {PROMO_BANNERS[currentIndex].subtitle}
              </motion.span>
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="font-display text-3xl font-extrabold text-white sm:text-4xl"
              >
                {PROMO_BANNERS[currentIndex].title}
              </motion.h3>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="absolute right-0 top-0 h-full w-1/2 opacity-50 mix-blend-overlay sm:opacity-100 sm:mix-blend-normal mask-image:linear-gradient(to_left,black,transparent)]"
            >
              <img 
                src={PROMO_BANNERS[currentIndex].image} 
                alt="" 
                className="h-full w-full object-cover"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {PROMO_BANNERS.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className="group relative flex h-2 w-2 items-center justify-center outline-none"
          >
            <motion.div
              animate={{
                width: currentIndex === index ? 24 : 8,
                backgroundColor: currentIndex === index ? '#ffffff' : 'rgba(255,255,255,0.4)',
              }}
              className="h-1.5 rounded-full"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
