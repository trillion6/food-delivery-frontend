import { motion } from 'framer-motion';

interface ProgressIndicatorProps {
  totalSteps: number;
  currentStep: number;
}

/**
 * ProgressIndicator — Animated dots that expand when active.
 */
export function ProgressIndicator({ totalSteps, currentStep }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: totalSteps }).map((_, index) => {
        const isActive = index === currentStep;
        
        return (
          <motion.div
            key={index}
            initial={false}
            animate={{
              width: isActive ? 32 : 8,
              backgroundColor: isActive 
                ? 'var(--color-primary)' 
                : 'var(--color-border)',
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="h-2 rounded-full"
            aria-label={isActive ? `Step ${index + 1} of ${totalSteps} (Current)` : `Step ${index + 1} of ${totalSteps}`}
          />
        );
      })}
    </div>
  );
}
