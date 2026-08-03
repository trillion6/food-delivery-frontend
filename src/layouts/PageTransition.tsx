import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { pageVariants, DURATION, EASING } from '@/constants/design-system';

/**
 * PageTransition — wraps route content with a smooth enter/exit animation.
 *
 * Pair with `<AnimatePresence mode="wait">` in the router (see App.tsx)
 * keyed by `location.pathname` so each route animates in/out.
 * Respects reduced motion automatically via framer-motion.
 *
 * @example
 * <AnimatePresence mode="wait">
 *   <Routes location={location} key={location.pathname}>
 *     <Route element={<PageTransition><RestaurantListing /></PageTransition>} />
 *   </Routes>
 * </AnimatePresence>
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      transition={{ duration: DURATION.page, ease: EASING.standard }}
      className="mx-auto w-full"
    >
      {children}
    </motion.div>
  );
}
