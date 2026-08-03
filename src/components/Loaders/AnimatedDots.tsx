import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedDotsProps {
  className?: string;
}

/**
 * AnimatedDots — Three bouncing dots loader.
 */
export function AnimatedDots({ className }: AnimatedDotsProps) {
  const dotVariants = {
    initial: { y: 0, opacity: 0.5 },
    animate: { y: -6, opacity: 1 },
  };

  return (
    <div className={cn('flex items-center justify-center gap-1.5', className)}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          variants={dotVariants}
          initial="initial"
          animate="animate"
          transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
            delay: i * 0.15,
          }}
          className="size-2 rounded-full bg-primary"
        />
      ))}
    </div>
  );
}
