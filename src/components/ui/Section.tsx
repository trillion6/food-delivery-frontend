import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/**
 * Section — vertical rhythm + optional container for page blocks.
 *
 * Gives every page section consistent, generous vertical spacing
 * (mobile-first: 4rem → 6rem on desktop) and optional background
 * treatment, so sections stay aligned without repeating spacing
 * classes all over the page.
 */
interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** Vertical padding preset */
  spacing?: 'none' | 'sm' | 'base' | 'lg' | 'xl';
  /** Wrap content in the centered page container. Disable for full-bleed. */
  padded?: boolean;
  /** Semantic element to render — defaults to <section> */
  as?: 'section' | 'div' | 'article';
}

const spacingClasses: Record<NonNullable<SectionProps['spacing']>, string> = {
  none: '',
  sm: 'py-6',
  base: 'py-10 md:py-14',
  lg: 'py-14 md:py-20',
  xl: 'py-20 md:py-28',
};

export function Section({
  className,
  spacing = 'base',
  padded = true,
  as: Tag = 'section',
  children,
  ...props
}: SectionProps) {
  return (
    <Tag className={cn('scroll-mt-24', spacingClasses[spacing], className)} {...props}>
      {padded ? (
        <div className="mx-auto w-full max-w-(--container-page) px-5 sm:px-8 lg:px-12">
          {children}
        </div>
      ) : (
        children
      )}
    </Tag>
  );
}
