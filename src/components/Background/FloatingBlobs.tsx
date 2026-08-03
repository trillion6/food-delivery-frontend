import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FloatingBlobsProps {
  className?: string;
}

/**
 * FloatingBlobs — Abstract, softly glowing blurred orbs for premium backgrounds.
 */
export function FloatingBlobs({ className }: FloatingBlobsProps) {
  return (
    <div className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}>
      {/* Top right blob */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, 40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          ease: 'easeInOut',
          repeat: Infinity,
        }}
        className="absolute -right-[10%] -top-[10%] h-[50vh] w-[50vh] rounded-full bg-primary/20 blur-[100px] dark:bg-primary/10"
      />
      {/* Bottom left blob */}
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 18,
          ease: 'easeInOut',
          repeat: Infinity,
        }}
        className="absolute -bottom-[10%] -left-[10%] h-[60vh] w-[60vh] rounded-full bg-secondary hover:bg-secondary-hover/50 blur-[120px] dark:bg-accent"
      />
    </div>
  );
}
