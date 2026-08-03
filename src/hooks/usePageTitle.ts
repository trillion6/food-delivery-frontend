import { useEffect } from 'react';
import { APP_NAME } from '@/constants/app';

/**
 * usePageTitle — sets `document.title` to "<title> · Savorly".
 * Keeps every page's browser tab + a11y name in sync with the route.
 *
 * @example usePageTitle('Restaurants') → "Restaurants · Savorly"
 */
export function usePageTitle(title?: string): void {
  useEffect(() => {
    const suffix = APP_NAME;
    document.title = title ? `${title} · ${suffix}` : suffix;
    return () => {
      document.title = suffix;
    };
  }, [title]);
}
