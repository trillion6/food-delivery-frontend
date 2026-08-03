import { useEffect, useRef } from 'react';
import { animate, useInView, useMotionValue, useTransform, motion } from 'framer-motion';

/**
 * AnimatedCounter — smoothly counts from 0 (or `from`) to `to` when it
 * scrolls into view. Reads natural numbers with formatted separators.
 *
 * Used for restaurant counts, ratings, delivery-time stats, etc.
 *
 * @example
 * <AnimatedCounter to={124} format="count" className="font-display text-3xl" />
 */
export interface AnimatedCounterProps {
  /** Target value */
  to: number;
  /** Start value (defaults to 0) */
  from?: number;
  /** Duration in seconds */
  duration?: number;
  /** Number formatting */
  format?: 'count' | 'decimal' | 'none';
  /** Decimal places when format = 'decimal' */
  decimals?: number;
  className?: string;
}

const formatters: Record<NonNullable<AnimatedCounterProps['format']>, (value: number, decimals: number) => string> = {
  count: (value) => Math.round(value).toLocaleString(),
  decimal: (value, decimals) => value.toFixed(decimals),
  none: (value) => String(Math.round(value)),
};

export function AnimatedCounter({
  to,
  from = 0,
  duration = 1.2,
  format = 'count',
  decimals = 0,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const motionValue = useMotionValue(from);
  const text = useTransform(motionValue, (value) => formatters[format](value, decimals));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionValue, to, { duration, ease: 'easeOut' });
    return () => controls.stop();
  }, [inView, motionValue, to, duration]);

  return <motion.span ref={ref} className={className}>{text}</motion.span>;
}
