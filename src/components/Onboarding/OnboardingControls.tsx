import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check } from 'lucide-react';

interface OnboardingControlsProps {
  isLastStep: boolean;
  onNext: () => void;
  onSkip: () => void;
}

/**
 * OnboardingControls — Next and Skip buttons with micro-interactions.
 */
export function OnboardingControls({ isLastStep, onNext, onSkip }: OnboardingControlsProps) {
  return (
    <div className="flex w-full max-w-sm items-center justify-between px-8 pb-12 pt-4">
      {/* Skip Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLastStep ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          variant="ghost"
          onClick={onSkip}
          disabled={isLastStep}
          className="text-muted-foreground hover:text-foreground"
        >
          Skip
        </Button>
      </motion.div>

      {/* Next / Finish Button */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          variant="primary"
          onClick={onNext}
          size="lg"
          className="rounded-full pl-6 pr-4 shadow-lg shadow-primary/30"
        >
          {isLastStep ? (
            <>
              Get Started <Check className="ml-2 size-5" />
            </>
          ) : (
            <>
              Next <ArrowRight className="ml-2 size-5" />
            </>
          )}
        </Button>
      </motion.div>
    </div>
  );
}
