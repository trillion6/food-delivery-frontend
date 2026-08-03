import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * GlassWrapper — global background layer for the app.
 *
 * Renders subtle gradient blobs + grid that sit behind all pages and
 * cross-fade when the theme changes. Purely decorative (`aria-hidden`).
 * The wrapper itself is static; blobs drift slightly via Framer Motion.
 */
export function GlassWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-dvh">
      {/* Ambience layer */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        {/* Warm blobs that follow the theme through CSS variables */}
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-24 size-[28rem] rounded-full bg-primary/12 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 22, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -right-32 size-[32rem] rounded-full bg-highlight/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 16, 0], y: [0, -14, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/3 size-[26rem] rounded-full bg-secondary/60 blur-3xl"
        />

        {/* Subtle top highlight */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary/5 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
