import { cn } from '@/lib/utils';

interface NoiseOverlayProps {
  className?: string;
  opacity?: number;
}

/**
 * NoiseOverlay — subtle SVG noise filter to add texture.
 */
export function NoiseOverlay({ className, opacity = 0.04 }: NoiseOverlayProps) {
  return (
    <div
      className={cn('pointer-events-none absolute inset-0 z-0', className)}
      style={{ opacity }}
    >
      <svg
        className="h-full w-full opacity-100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}
