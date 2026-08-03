import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * Input — accessible text field with variants and focus glow.
 *
 * - `size`: default | lg — lg pairs with the large search fields.
 * - `tone`: default | error | success — tones the border + focus ring.
 * - Icon adornments: wrap with `<InputGroup>` for leading/trailing icons.
 *
 * SOLID: single responsibility; variants via CVA.
 */

export const inputVariants = cva(
  'flex w-full rounded-xl border border-input bg-background text-sm shadow-sm outline-none transition-all duration-300 placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      size: {
        default: 'h-11 px-4',
        lg: 'h-13 px-5 text-base',
      },
      tone: {
        default: '',
        error: 'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/30',
        success: 'border-success focus-visible:border-success focus-visible:ring-success/30',
      },
    },
    defaultVariants: {
      size: 'default',
      tone: 'default',
    },
  },
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, tone, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(inputVariants({ size, tone, className }))}
      {...props}
    />
  ),
);
Input.displayName = 'Input';

/** InputGroup — positions leading/trailing icons inside the field. */
export interface InputGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Render children with the input in a flex row */
  className?: string;
}

export function InputGroup({ className, children, ...props }: InputGroupProps) {
  return (
    <div className={cn('relative flex items-center', className)} {...props}>
      {children}
    </div>
  );
}
