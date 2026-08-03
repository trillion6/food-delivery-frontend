import { motion } from 'framer-motion';
import * as React from 'react';

/**
 * A purely CSS/SVG based Mock Map that looks premium and animated.
 */
export function MockMap({ children }: { children?: React.ReactNode }) {
  return (
    <div className="absolute inset-0 bg-[#E8EAED] dark:bg-[#1E1E1E] overflow-hidden">
      {/* Soft Grid/Roads Background Pattern */}
      <div 
        className="absolute inset-0 opacity-20 dark:opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(to right, #9ca3af 2px, transparent 2px),
            linear-gradient(to bottom, #9ca3af 2px, transparent 2px)
          `,
          backgroundSize: '100px 100px',
        }}
      />
      
      {/* Decorative River/Park elements (SVG) */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        {/* River */}
        <motion.path 
          d="M -100 800 Q 200 400 400 600 T 900 200" 
          fill="none" 
          stroke="var(--primary)" 
          strokeWidth="60"
          strokeOpacity="0.1"
          strokeLinecap="round"
        />
        {/* Park areas */}
        <path d="M 50 100 Q 150 50 200 200 Q 100 250 50 100 Z" fill="#4ade80" fillOpacity="0.1" />
        <path d="M 600 700 Q 750 600 800 800 Q 600 850 600 700 Z" fill="#4ade80" fillOpacity="0.1" />
      </svg>

      {/* Buildings mock blocks */}
      <div className="absolute top-20 left-[10%] w-24 h-32 bg-black/5 dark:bg-white/5 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,0.05)]" />
      <div className="absolute top-40 right-[20%] w-32 h-24 bg-black/5 dark:bg-white/5 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,0.05)]" />
      <div className="absolute bottom-60 left-[30%] w-40 h-40 bg-black/5 dark:bg-white/5 rounded-xl shadow-[4px_4px_0_0_rgba(0,0,0,0.05)]" />

      {/* Children layers (Routes, Markers, Rider) */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
        {children}
      </div>
      
      {/* Fade overlay for bottom sheet */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none" />
    </div>
  );
}
