import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedGradientProps {
  className?: string;
}

/**
 * AnimatedGradient — A smoothly shifting, premium gradient background.
 */
export function AnimatedGradient({ className }: AnimatedGradientProps) {
  return (
    <div
      className={cn(
        'absolute inset-0 -z-10 overflow-hidden bg-background',
        className
      )}
    >
      <motion.div
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 100%', '100% 0%', '0% 0%'],
        }}
        transition={{
          duration: 20,
          ease: 'linear',
          repeat: Infinity,
        }}
        className="absolute inset-[-50%] bg-[radial-gradient(circle_at_center,var(--color-primary-soft)_0%,transparent_50%),radial-gradient(circle_at_bottom_right,var(--color-secondary)_0%,transparent_50%)] bg-[length:100%_100%] opacity-70 dark:bg-[radial-gradient(circle_at_center,var(--color-accent-hover)_0%,transparent_50%),radial-gradient(circle_at_bottom_right,var(--color-accent)_0%,transparent_50%)]"
      />
    </div>
  );
}
