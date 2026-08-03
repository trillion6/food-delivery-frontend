import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AnimatedGradient } from '@/components/Background/AnimatedGradient';
import { FloatingBlobs } from '@/components/Background/FloatingBlobs';
import { NoiseOverlay } from '@/components/Background/NoiseOverlay';
import { GlassOverlay } from '@/components/Background/GlassOverlay';
import { AnimatedDots } from '@/components/Loaders/AnimatedDots';
import { APP_NAME } from '@/constants/app';

/**
 * SplashScreen — Premium entry experience with logo draw and brand reveal.
 * Navigates to onboarding automatically after animation.
 */
export function SplashScreen() {
  const navigate = useNavigate();
  const [isRevealed, setIsRevealed] = React.useState(false);

  React.useEffect(() => {
    // 1. Logo draws (1s)
    // 2. Brand reveals + glows (1s)
    // 3. Holds for short time
    // 4. Navigates away
    const revealTimer = setTimeout(() => setIsRevealed(true), 1200);
    const navTimer = setTimeout(() => {
      navigate('/onboarding', { replace: true });
    }, 3200);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(navTimer);
    };
  }, [navigate]);

  return (
    <div className="relative flex h-dvh w-full items-center justify-center overflow-hidden">
      {/* Premium Backgrounds */}
      <AnimatedGradient />
      <FloatingBlobs />
      <NoiseOverlay opacity={0.03} />

      <GlassOverlay className="flex h-64 w-64 flex-col items-center justify-center rounded-3xl border-white/30 shadow-2xl dark:border-white/10 dark:bg-black/20">
        <div className="flex flex-col items-center gap-6">
          {/* Logo Animation (SVG Path Draw) */}
          <div className="relative flex size-20 items-center justify-center">
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-16 text-primary"
            >
              <motion.path
                d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, ease: 'easeInOut' }}
              />
              <motion.path
                d="M7 2v20"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, ease: 'easeInOut', delay: 0.2 }}
              />
              <motion.path
                d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, ease: 'easeInOut', delay: 0.4 }}
              />
            </motion.svg>
            
            {/* Glow effect that pulses after draw */}
            <AnimatePresence>
              {isRevealed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1.2 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
                  className="absolute inset-0 -z-10 rounded-full bg-primary/20 blur-xl"
                />
              )}
            </AnimatePresence>
          </div>

          {/* Brand Name Reveal */}
          <AnimatePresence>
            {isRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="flex flex-col items-center gap-4"
              >
                <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
                  {APP_NAME}
                </h1>
                <AnimatedDots className="opacity-80" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </GlassOverlay>
    </div>
  );
}
