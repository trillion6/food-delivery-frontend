import * as React from 'react';
import { motion, useSpring } from 'framer-motion';

export function CursorSpotlight() {
  const [isVisible, setIsVisible] = React.useState(false);

  // Use springs for ultra-smooth trailing effect
  const cursorX = useSpring(0, { stiffness: 300, damping: 28, mass: 0.5 });
  const cursorY = useSpring(0, { stiffness: 300, damping: 28, mass: 0.5 });

  React.useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 200); // 200 is half of the spotlight width (400)
      cursorY.set(e.clientY - 200);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', moveCursor);
    document.body.addEventListener('mouseenter', handleMouseEnter);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    // Initial check
    setIsVisible(true);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden"
      style={{ mixBlendMode: 'screen' }}
    >
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        className="absolute h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px] will-change-transform"
      />
    </motion.div>
  );
}
