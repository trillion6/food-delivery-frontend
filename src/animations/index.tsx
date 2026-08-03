import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionProps,
  type Variants,
} from 'framer-motion';
import * as React from 'react';
import {
  DURATION,
  EASING,
  fadeIn,
  fadeUp,
  staggerContainer,
} from '@/constants/design-system';
import { cn } from '@/lib/utils';

/**
 * Animation utilities — reusable motion primitives.
 *
 * Every animated surface in the app should prefer these over raw
 * `<motion.div>` so behavior stays consistent + reduced-motion safe.
 */

/* ==========================================================================
   MotionSafe — resolves to true when the user prefers reduced motion.
   Use to gate decorative animation (floats, parallax, loops).
   ========================================================================== */
export { useReducedMotion as useMotionSafe };

/* ==========================================================================
   Reveal — fades/slides children into view on scroll, once.
   ========================================================================== */
export interface RevealProps extends MotionProps {
  /** Variants to play on enter (defaults to fadeUp) */
  variants?: Variants;
  /** Stagger children via the container variant */
  stagger?: boolean;
  /** Render as a different element (only affects the wrapper) */
  as?: 'div' | 'section' | 'article' | 'li';
  className?: string;
  children: React.ReactNode;
}

export function Reveal({
  variants = fadeUp,
  stagger = false,
  as = 'div',
  className,
  children,
  ...props
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Tag = as === 'div' ? motion.div : motion[as];

  return (
    <Tag
      variants={stagger ? staggerContainer : variants}
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, margin: '-60px' }}
      className={cn(stagger && 'contents', className)}
      {...props}
    >
      {stagger
        ? React.Children.map(children, (child) =>
            React.isValidElement(child) ? (
              <span className="contents">{child}</span>
            ) : (
              child
            ),
          )
        : children}
    </Tag>
  );
}

/* ==========================================================================
   AnimatePresence-safe page transition wrapper — see PageTransition in
   layouts. `Reveal` is for sections; PageTransition is for routes.
   ========================================================================== */

/* ==========================================================================
   Float — gentle perpetual bob for decorative elements (images, blobs).
   Disabled automatically under reduced motion.
   ========================================================================== */
export function Float({
  className,
  children,
  distance = 10,
  duration = 4,
  delay = 0,
  ...props
}: {
  className?: string;
  children: React.ReactNode;
  /** Vertical travel in px */
  distance?: number;
  /** Seconds per cycle */
  duration?: number;
  /** Stagger offset */
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduceMotion ? undefined : { y: [0, -distance, 0] }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ==========================================================================
   Parallax — element translates at a fraction of scroll velocity.
   `speed = 0.5` moves slower than scroll; `-0.3` moves opposite direction.
   ========================================================================== */
export function Parallax({
  className,
  children,
  speed = 0.5,
  range = 100,
  ...props
}: {
  className?: string;
  children: React.ReactNode;
  /** Scroll-to-translate factor (positive = slower) */
  speed?: number;
  /** Max translation in px */
  range?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const transform = useTransform(
    scrollYProgress,
    [0, 1],
    [range * speed, -range * speed],
  );
  const spring = useSpring(transform, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  return (
    <motion.div
      ref={ref}
      className={cn('will-change-transform', className)}
      style={reduceMotion ? undefined : { y: spring }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ==========================================================================
   Presets re-exported for convenience.
   ========================================================================== */
export { fadeIn, fadeUp, staggerContainer, DURATION, EASING };
