import * as React from 'react';
import { cn } from '@/lib/utils';

interface GlassOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

/**
 * GlassOverlay — Reusable wrapper for a heavily blurred, glassmorphism container.
 */
export function GlassOverlay({ className, children, ...props }: GlassOverlayProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden border border-white/20 bg-white/10 backdrop-blur-md dark:border-white/10 dark:bg-black/10',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
