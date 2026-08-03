import { motion} from 'framer-motion';

export interface SlideData {
  id: string;
  title: string;
  description: string;
}

interface OnboardingSlideProps {
  slide: SlideData;
  direction: number; // 1 for next, -1 for prev
}

const slideVariants = {
  enter: (direction: number) => {
    return {
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    };
  },
};

/**
 * OnboardingSlide — Renders the content of a single onboarding step with slide/scale animations.
 */
export function OnboardingSlide({ slide, direction }: OnboardingSlideProps) {
  return (
    <motion.div
      key={slide.id}
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 },
      }}
      className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
    >
      {/* Large illustration placeholder */}
      <motion.div 
        layoutId={`illustration-${slide.id}`}
        className="mb-12 flex h-64 w-full max-w-sm items-center justify-center rounded-3xl bg-secondary/50 shadow-inner dark:bg-card/20"
      >
        <span className="text-muted-foreground/50">Illustration Placeholder</span>
      </motion.div>

      {/* Content */}
      <div className="space-y-4 max-w-sm">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-3xl font-bold tracking-tight text-foreground"
        >
          {slide.title}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground leading-relaxed text-lg"
        >
          {slide.description}
        </motion.p>
      </div>
    </motion.div>
  );
}
