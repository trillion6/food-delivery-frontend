import { motion } from 'framer-motion';
import { MOCK_ROUTE_PATH } from '@/data/trackingMockData';

interface RouteLayerProps {
  progress: number; // 0 to 1
}

export function RouteLayer({ progress }: RouteLayerProps) {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px]">
      <svg 
        width="400" 
        height="300" 
        viewBox="0 0 400 300" 
        className="overflow-visible"
      >
        {/* Base Track (Subtle) */}
        <path
          d={MOCK_ROUTE_PATH}
          fill="none"
          stroke="var(--foreground)"
          strokeOpacity="0.1"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Animated Progress Track (Glow) */}
        <motion.path
          d={MOCK_ROUTE_PATH}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: progress }}
          transition={{ duration: 0.5, ease: "linear" }}
          style={{
            filter: 'drop-shadow(0px 0px 8px var(--primary))'
          }}
        />
      </svg>
    </div>
  );
}
