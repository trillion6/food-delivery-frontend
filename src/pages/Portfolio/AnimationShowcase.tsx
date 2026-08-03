import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Transitions, MotionVariants } from '@/animations/motion-system';

export function AnimationShowcase() {
  const [isVisible, setIsVisible] = React.useState(true);

  return (
    <div className="space-y-8">
      {/* Spring Physics */}
      <div className="bg-card border border-border p-8 rounded-[32px] overflow-hidden relative">
        <h2 className="font-sora font-semibold text-xl mb-2">Spring Physics</h2>
        <p className="text-muted-foreground text-sm mb-8">Click the box to see `Transitions.spring` in action.</p>
        
        <div className="h-64 flex items-center justify-center bg-secondary/50 rounded-2xl">
          <motion.div
            layout
            onClick={() => setIsVisible(!isVisible)}
            transition={Transitions.spring}
            className="bg-primary shadow-xl cursor-pointer flex items-center justify-center text-primary-foreground font-medium"
            style={{
              width: isVisible ? 100 : 200,
              height: isVisible ? 100 : 200,
              borderRadius: isVisible ? 20 : 100,
              rotate: isVisible ? 0 : 180,
            }}
          >
            Click Me
          </motion.div>
        </div>
      </div>

      {/* Page Transitions */}
      <div className="bg-card border border-border p-8 rounded-[32px]">
        <h2 className="font-sora font-semibold text-xl mb-2">Page & Card Exits</h2>
        <p className="text-muted-foreground text-sm mb-8">Notice the smooth scale-down exit (`AnimatePresence`).</p>
        
        <div className="flex flex-col items-center">
          <button 
            onClick={() => setIsVisible(!isVisible)}
            className="mb-8 px-6 py-2 bg-secondary rounded-full"
          >
            Toggle Card
          </button>
          
          <div className="h-48 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {isVisible && (
                <motion.div
                  key="card"
                  variants={MotionVariants.slideUp}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="w-64 h-32 bg-foreground text-background rounded-2xl flex items-center justify-center shadow-xl"
                >
                  Smooth Entrance
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
