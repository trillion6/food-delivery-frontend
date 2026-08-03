import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import type { Restaurant } from '@/data/types';

/**
 * MapPreview — static decorative "map" with animated near-you pins.
 * No real maps, no external tiles: a premium gradient canvas with a
 * subtle grid + glowing pulsing markers. Sits inside a glass panel.
 */
export interface MapPreviewProps {
  /** Nearby restaurants rendered as pins */
  restaurants: Restaurant[];
  /** Fixed height */
  className?: string;
}

export function MapPreview({ restaurants, className }: MapPreviewProps) {
  /* Deterministic pseudo-positions for pins (rotate evenly in a ring) */
  const positioned = restaurants.slice(0, 6).map((restaurant, index) => {
    const angle = (index / 6) * Math.PI * 2 - Math.PI / 2;
    const radiusX = 26 + (index % 3) * 8;
    const radiusY = 16 + (index % 2) * 9;
    return {
      restaurant,
      left: 50 + radiusX * Math.cos(angle),
      top: 50 + radiusY * Math.sin(angle) * 0.8,
    };
  });

  return (
    <section
      aria-label="Nearby restaurants map"
      className={`relative overflow-hidden rounded-3xl border border-border shadow-inner ${className ?? ''}`}
    >
      {/* Canvas "map" */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-soft via-background to-secondary" aria-hidden />
      {/* Grid lines */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          color: 'var(--color-foreground)',
        }}
      />
      {/* Soft blobs */}
      <div aria-hidden className="absolute -left-16 top-10 size-52 rounded-full bg-primary/15 blur-3xl" />
      <div aria-hidden className="absolute -right-10 bottom-0 size-56 rounded-full bg-highlight/20 blur-3xl" />

      {/* Pins */}
      {positioned.map(({ restaurant, left, top }) => (
        <motion.div
          key={restaurant.id}
          className="absolute z-10 -translate-x-1/2 -translate-y-full cursor-pointer"
          style={{ left: `${left}%`, top: `${top}%` }}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.2 }}
          title={restaurant.name}
        >
          {/* Pulsing halo */}
          <span
            aria-hidden
            className="absolute -inset-3 animate-ping rounded-full bg-primary/30"
            style={{ animationDuration: '2.4s' }}
          />
          <span className="relative flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/40">
            <MapPin className="size-4" fill="currentColor" aria-hidden />
          </span>
        </motion.div>
      ))}

      {/* Glass overlay bar */}
      <div className="glass absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl px-4 py-3">
        <p className="text-sm font-semibold text-foreground">
          {restaurants.slice(0, 6).length}+ restaurants near you
        </p>
        <span className="flex items-center gap-1 text-xs font-medium text-primary">
          <Navigation className="size-3.5" aria-hidden />
          Use map view
        </span>
      </div>
    </section>
  );
}
