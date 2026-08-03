/**
 * Global Motion System
 * 
 * Reusable Framer Motion variants and transition configurations.
 * Guarantees consistent easing and durations across the entire app.
 */

export const Transitions = {
  spring: {
    type: "spring",
    stiffness: 400,
    damping: 30,
    mass: 1,
  },
  smooth: {
    type: "tween",
    ease: [0.25, 0.1, 0.25, 1],
    duration: 0.3,
  },
  snappy: {
    type: "tween",
    ease: [0.17, 0.67, 0.14, 1.03],
    duration: 0.4,
  }
} as const;

export const MotionVariants = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: Transitions.smooth },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  },
  
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: Transitions.spring },
    exit: { opacity: 0, y: -20, transition: Transitions.smooth },
  },
  
  slideInRight: {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0, transition: Transitions.spring },
    exit: { opacity: 0, x: 50, transition: Transitions.smooth },
  },
  
  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1, transition: Transitions.spring },
    exit: { opacity: 0, scale: 0.9, transition: Transitions.smooth },
  },
  
  staggerContainer: {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      }
    }
  }
} as const;
