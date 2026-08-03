/**
 * Global Design Tokens
 * 
 * Standardized values for spacing, typography, shadows, and radii.
 * Use these constants instead of hardcoding pixel values to ensure consistency.
 */

export const Spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
  section: '64px',
} as const;

export const BorderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  xxl: '24px',
  full: '9999px',
} as const;

export const Shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  glow: '0 0 20px 0 rgb(var(--primary) / 0.3)',
} as const;

export const Typography = {
  h1: 'text-4xl font-display font-bold tracking-tight',
  h2: 'text-3xl font-display font-bold tracking-tight',
  h3: 'text-2xl font-display font-bold tracking-tight',
  h4: 'text-xl font-display font-bold',
  body: 'text-base font-sans',
  bodySmall: 'text-sm font-sans',
  caption: 'text-xs font-sans text-muted-foreground',
} as const;
