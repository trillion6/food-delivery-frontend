import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { OnboardingSlide, type SlideData } from './OnboardingSlide';
import { OnboardingControls } from './OnboardingControls';
import { ProgressIndicator } from './ProgressIndicator';
import { AnimatedGradient } from '@/components/Background/AnimatedGradient';
import { FloatingBlobs } from '@/components/Background/FloatingBlobs';

const ONBOARDING_SLIDES: SlideData[] = [
  {
    id: 'slide-1',
    title: 'Food Delivered Fast',
    description: 'Discover thousands of restaurants and get your favorite meals delivered in minutes.',
  },
  {
    id: 'slide-2',
    title: 'Fresh & Delicious',
    description: 'Explore premium restaurants with carefully curated menus and top-rated chefs.',
  },
  {
    id: 'slide-3',
    title: 'Track Every Order',
    description: 'Experience real-time order tracking with a beautiful delivery experience.',
  },
];

const SWIPE_CONFIDENCE_THRESHOLD = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

/**
 * OnboardingFlow — Orchestrates the onboarding experience.
 * Manages slide state, swipe gestures, and backgrounds.
 */
export function OnboardingFlow() {
  const navigate = useNavigate();
  const [[page, direction], setPage] = React.useState([0, 0]);

  const slideIndex = Math.abs(page % ONBOARDING_SLIDES.length);
  const isLastStep = slideIndex === ONBOARDING_SLIDES.length - 1;

  const paginate = React.useCallback((newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  }, [page]);

  const handleNext = () => {
    if (isLastStep) {
      handleComplete();
    } else {
      paginate(1);
    }
  };

  const handleSkip = () => {
    handleComplete();
  };

  const handleComplete = () => {
    // Navigate to the restaurants listing upon completion.
    // If you just wanted this to be a dead-end, we could change this.
    navigate('/home', { replace: true });
  };

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-background">
      {/* Backgrounds */}
      <AnimatedGradient />
      <FloatingBlobs />

      {/* Main Content Area (Swipeable) */}
      <div className="relative flex-1">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            className="absolute inset-0"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(_: unknown, { offset, velocity }: PanInfo) => {
              const swipe = swipePower(offset.x, velocity.x);

              if (swipe < -SWIPE_CONFIDENCE_THRESHOLD) {
                if (!isLastStep) paginate(1);
              } else if (swipe > SWIPE_CONFIDENCE_THRESHOLD) {
                if (slideIndex > 0) paginate(-1);
              }
            }}
          >
            <OnboardingSlide
              slide={ONBOARDING_SLIDES[slideIndex]}
              direction={direction}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls Area */}
      <div className="relative z-10 flex flex-col items-center gap-6 pb-safe">
        <ProgressIndicator 
          totalSteps={ONBOARDING_SLIDES.length} 
          currentStep={slideIndex} 
        />
        <OnboardingControls 
          isLastStep={isLastStep}
          onNext={handleNext}
          onSkip={handleSkip}
        />
      </div>
    </div>
  );
}
