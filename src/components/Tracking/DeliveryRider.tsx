import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';
import { MOCK_RIDER_COORDS } from '@/data/trackingMockData';

interface DeliveryRiderProps {
  progress: number; // 0 to 1
}

export function DeliveryRider({ progress }: DeliveryRiderProps) {
  // Interpolate position based on progress
  const totalPoints = MOCK_RIDER_COORDS.length;
  const rawIndex = progress * (totalPoints - 1);
  const index = Math.floor(rawIndex);
  const remainder = rawIndex - index;

  const current = MOCK_RIDER_COORDS[index];
  const next = MOCK_RIDER_COORDS[Math.min(index + 1, totalPoints - 1)];

  const x = current.x + (next.x - current.x) * remainder;
  const y = current.y + (next.y - current.y) * remainder;

  // Calculate rotation (angle between current and next)
  let angle = 0;
  if (next.x !== current.x || next.y !== current.y) {
    angle = Math.atan2(next.y - current.y, next.x - current.x) * (180 / Math.PI);
  } else if (index > 0) {
    // If at the very end, keep previous angle
    const prev = MOCK_RIDER_COORDS[index - 1];
    angle = Math.atan2(current.y - prev.y, current.x - prev.x) * (180 / Math.PI);
  }
  
  // Add 90 degrees because our icon points upwards by default
  angle += 90;

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px]">
      <motion.div
        className="absolute z-20 pointer-events-none"
        animate={{ x, y, rotate: angle }}
        transition={{ type: 'tween', ease: 'linear', duration: 0.1 }}
        style={{ transformOrigin: 'center center', marginLeft: -24, marginTop: -24 }}
      >
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-xl border-4 border-primary">
          <Navigation className="size-6 text-primary fill-primary" />
          
          {/* Subtle pulse trail */}
          <motion.div
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="absolute inset-0 rounded-full border-2 border-primary"
          />
        </div>
      </motion.div>
    </div>
  );
}
