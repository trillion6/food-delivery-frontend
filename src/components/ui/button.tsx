import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Button — the primary interactive primitive (shadcn/ui-style).
 *
 * - Variants via CVA: primary | secondary | outline | ghost | destructive | link
 * - Sizes via CVA: sm | default | lg | icon
 * - Press feedback via CSS `active:scale`; animated ripple + shine sweep on hover
 * - Renders as `<button>` by default; pass `asChild` to render any
 *   React element (e.g. react-router `Link`) with the same styles.
 *
 * SOLID: single responsibility; open for extension through variants.
 */

export const buttonVariants = cva(
  'group/button relative inline-flex shrink-0 select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl font-semibold transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary-hover hover:shadow-glow active:scale-[0.98]',
        secondary:
          'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary-hover hover:shadow-md active:scale-[0.97]',
        outline:
          'border border-border bg-transparent text-foreground shadow-sm hover:border-primary/50 hover:bg-primary-soft/50 hover:text-primary active:scale-[0.98]',
        ghost:
          'bg-transparent text-foreground hover:bg-muted hover:text-foreground active:scale-[0.97]',
        destructive:
          'bg-destructive text-destructive-foreground shadow-sm shadow-destructive/30 hover:bg-destructive/90 active:scale-[0.98]',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-9 rounded-lg px-3 text-sm',
        default: 'h-11 px-5 text-sm',
        lg: 'h-12 px-7 text-base',
        icon: 'size-10 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render child element with button styles (e.g. <Button asChild><Link /></Button>) */
  asChild?: boolean;
}

/** Ripple — a single expanding ink circle launched on click. */
interface Ripple {
  x: number;
  y: number;
  size: number;
  id: number;
}

/**
 * Standard Savorly Button primitive.
 * Supports refs, accessibility defaults, and multiple design variants.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const [ripples, setRipples] = React.useState<Ripple[]>([]);
    const rippleId = React.useRef(0);
    const timer = React.useRef<number | null>(null);

    React.useEffect(() => {
      return () => {
        if (timer.current !== null) window.clearTimeout(timer.current);
      };
    }, []);

    const createRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      rippleId.current += 1;
      const id = rippleId.current;
      setRipples((prev) => [
        ...prev,
        {
          x: event.clientX - rect.left - size / 2,
          y: event.clientY - rect.top - size / 2,
          size,
          id,
        },
      ]);
      timer.current = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 600);
    };

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      createRipple(event);
      props.onClick?.(event);
    };

    const Comp = asChild ? Slot : 'button';
    const classes = cn(buttonVariants({ variant, size, className }));

    return (
      <Comp
        ref={ref}
        className={classes}
        onClick={handleClick}
        {...props}
      >
        {/* Ripple layer */}
        {!asChild && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          >
            {ripples.map((ripple) => (
              <motion.span
                key={ripple.id}
                className="absolute rounded-full bg-white/40"
                style={{
                  left: ripple.x,
                  top: ripple.y,
                  width: ripple.size,
                  height: ripple.size,
                }}
                initial={{ opacity: 1, scale: 0 }}
                animate={{ opacity: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            ))}
          </span>
        )}
        {/* Shine sweep on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover/button:translate-x-full"
        />
        {props.children}
      </Comp>
    );
  },
);

Button.displayName = 'Button';
