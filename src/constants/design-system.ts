import type { Variants } from 'framer-motion';

/**
 * Design system constants — single source of truth for code-side values.
 *
 * CSS tokens (colors, typography, shadows, radius) live in `src/index.css`
 * because Tailwind v4 generates utilities from them. This file holds the
 * values TypeScript needs: responsive breakpoints, spacing scale, z-index
 * scale, radii, shadows, and Framer Motion animation variants.
 */

/* ====== Responsive breakpoints (mirror of src/index.css @theme) ========= */
export const BREAKPOINTS = {
  /** 480px — small phones */
  xs: 480,
  /** 640px — large phones / portrait */
  sm: 640,
  /** 768px — tablets */
  md: 768,
  /** 1024px — laptops / landscape */
  lg: 1024,
  /** 1280px — desktops */
  xl: 1280,
  /** 1536px — widescreens */
  '2xl': 1536,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

/**
 * `isViewportUp` — media-query helper for JS-side responsive logic.
 * Prefer Tailwind classes for styling; use this for conditional rendering,
 * e.g. `<header>{!isDesktop && <MobileMenu />}</header>`.
 */
export function isViewportUp(minWidth: Breakpoint | number): boolean {
  return window.matchMedia(`(min-width: ${BREAKPOINTS[minWidth as Breakpoint] ?? minWidth}px)`).matches;
}

/* ====== Spacing scale (Tailwind default, exposed for JS use) ============ */
export const SPACING = {
  xs: '0.375rem', // 6px
  sm: '0.5rem', // 8px
  md: '0.75rem', // 12px
  lg: '1rem', // 16px
  xl: '1.5rem', // 24px
  '2xl': '2rem', // 32px
  '3xl': '3rem', // 48px
  '4xl': '4rem', // 64px
  '5xl': '6rem', // 96px
} as const;

/* ====== Z-index scale — keep all stacking in one place ================== */
export const Z_INDEX = {
  base: 0,
  navbar: 50,
  dropdown: 100,
  sticky: 200,
  overlay: 300,
  modal: 400,
  toast: 500,
  tooltip: 600,
} as const;

/* ====== Radii (JS-side reference; CSS lives in index.css @theme) ======== */
export const RADIUS = {
  xs: '0.375rem',
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.5rem',
  '2xl': '2rem',
  full: '9999px',
} as const;

/* ====== Shadows (JS-side reference; CSS lives in index.css @theme) ====== */
export const SHADOWS = {
  xs: 'var(--shadow-xs)',
  sm: 'var(--shadow-sm)',
  md: 'var(--shadow-md)',
  lg: 'var(--shadow-lg)',
  xl: 'var(--shadow-xl)',
  '2xl': 'var(--shadow-2xl)',
  glow: 'var(--shadow-glow)',
  inner: 'var(--shadow-inner)',
} as const;

/* ====== Layout dimensions ================================================ */
export const LAYOUT = {
  /** Reusable Container — max page width (72rem) */
  containerMax: '72rem',
  /** Header height on mobile (works with sticky positioning) */
  headerHeightMobile: '4rem', // 64px
  /** Header height on desktop */
  headerHeightDesktop: '4.5rem', // 72px
  /** Footer CTA band height (relative reference) */
  footerCtaHeight: '16rem',
  /** Page top padding used by layouts (accounts for fixed header) */
  pageTopPadding: '6rem',
} as const;

/* ====== Animation presets (shared by all Framer Motion usage) =========== */

/** Cubic-bezier tuple — matches Framer Motion's `BezierDefinition`. */
type Bezier = [number, number, number, number];

/* Ease curves — keep animation feel consistent across the app. */
export const EASING: {
  /** Standard UI motion */
  standard: Bezier;
  /** Decelerate into rest (entrances) */
  out: Bezier;
  /** Overshoot spring (playful, brand moments) */
  spring: Bezier;
  /** Gentle float (hero imagery) */
  float: Bezier;
} = {
  standard: [0.4, 0, 0.2, 1],
  out: [0, 0, 0.2, 1],
  spring: [0.34, 1.56, 0.64, 1],
  float: [0.22, 1, 0.36, 1],
};

export const DURATION = {
  fast: 0.2,
  base: 0.3,
  slow: 0.5,
  page: 0.4,
} as const;

/** Entrance variants — `initial` → `animate` / `whileInView`. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.base, ease: EASING.standard } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASING.out },
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASING.out },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.base, ease: EASING.spring },
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.slow, ease: EASING.out },
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.slow, ease: EASING.out },
  },
};

/**
 * `staggerContainer` — animate a parent so children reveal in sequence.
 * Children use `fadeUp` (or similar) with `transition.delay` omitted;
 * the parent staggers them automatically.
 *
 * @example
 * <motion.div variants={staggerContainer} initial="hidden" whileInView="visible">
 *   <motion.div variants={fadeUp} /> ...
 * </motion.div>
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

/** Page transition variants — used by the PageTransition wrapper. */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.page, ease: EASING.standard },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: DURATION.fast, ease: EASING.standard },
  },
};

/** Layout group transition — smooth shared-layout morphing (routing). */
export const layoutTransition = {
  duration: DURATION.base,
  ease: EASING.standard,
} as const satisfies import('framer-motion').Transition;
