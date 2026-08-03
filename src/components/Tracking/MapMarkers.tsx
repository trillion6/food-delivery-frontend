import { motion } from 'framer-motion';
import { Store, MapPin } from 'lucide-react';
import { MOCK_RIDER_COORDS } from '@/data/trackingMockData';

export function MapMarkers() {
  const start = MOCK_RIDER_COORDS[0];
  const end = MOCK_RIDER_COORDS[MOCK_RIDER_COORDS.length - 1];

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px]">
      
      {/* Restaurant Marker (Start) */}
      <div 
        className="absolute z-10" 
        style={{ left: start.x, top: start.y, transform: 'translate(-50%, -50%)' }}
      >
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 bg-primary/20 rounded-full blur-md scale-150"
        />
        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-card shadow-lg border-2 border-primary">
          <Store className="size-5 text-primary" />
        </div>
      </div>

      {/* Customer Marker (End) */}
      <div 
        className="absolute z-10" 
        style={{ left: end.x, top: end.y, transform: 'translate(-50%, -100%)' }}
      >
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ repeat: Infinity, duration: 2, delay: 1 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-4 bg-foreground/20 rounded-[100%] blur-sm"
        />
        <div className="relative flex flex-col items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background shadow-xl border-4 border-background">
            <MapPin className="size-6" />
          </div>
          <div className="w-1 h-3 bg-foreground" />
          <div className="w-2 h-1 bg-foreground rounded-full" />
        </div>
      </div>

    </div>
  );
}
