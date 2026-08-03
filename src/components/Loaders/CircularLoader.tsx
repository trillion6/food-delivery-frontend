import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CircularLoaderProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
}

/**
 * CircularLoader — SVG-based animated circular progress.
 */
export function CircularLoader({
  className,
  size = 40,
  strokeWidth = 4,
}: CircularLoaderProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  return (
    <div
      className={cn('relative flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      <svg className="absolute inset-0 h-full w-full -rotate-90">
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted opacity-20"
        />
        {/* Animated progress */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className="text-primary"
          strokeDasharray={circumference}
          animate={{
            strokeDashoffset: [circumference, circumference * 0.25, circumference],
            rotate: [0, 360],
          }}
          transition={{
            duration: 2,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        />
      </svg>
    </div>
  );
}
