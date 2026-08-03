import * as React from 'react';
import { motion } from 'framer-motion';

export function Confetti() {
  const [particles, setParticles] = React.useState<{ id: number; x: number; color: string; delay: number }[]>([]);

  React.useEffect(() => {
    const colors = ['#FF4D4D', '#F9CB28', '#45B36B', '#3B82F6', '#8B5CF6'];
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ top: '-10%', left: `${p.x}%`, rotate: 0, scale: 0 }}
          animate={{
            top: '120%',
            left: `${p.x + (Math.random() * 20 - 10)}%`, // drift
            rotate: Math.random() * 720 - 360,
            scale: Math.random() * 0.5 + 0.5,
          }}
          transition={{
            duration: Math.random() * 2 + 2,
            delay: p.delay,
            ease: [0.25, 0.46, 0.45, 0.94], // fast out, slow in
          }}
          className="absolute h-3 w-2 rounded-sm"
          style={{ backgroundColor: p.color }}
        />
      ))}
    </div>
  );
}
