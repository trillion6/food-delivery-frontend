import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * `cn` — the single class-composition helper for the whole app.
 *
 * Combines `clsx` (conditional class names) with `tailwind-merge`
 * (deduplicates conflicting Tailwind utilities, e.g. `px-4` + `px-6`
 * resolves to the last one instead of producing broken CSS).
 *
 * Every UI component accepts `className` and merges it with its own
 * variants through this function.
 *
 * @example
 * <Button className={cn('w-full', isLoading && 'opacity-60')} />
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
