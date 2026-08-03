import { Outlet } from 'react-router-dom';
import { FavoritesProvider } from '@/contexts/FavoritesContext';
import { GlassWrapper } from '@/components/layout/GlassWrapper';
import { ScrollToTop } from '@/components/layout/ScrollToTop';

/**
 * GlobalLayout — app-wide composition for every route.
 *
 * Responsibilities:
 * - Mount app-level providers (Favorites; ThemeProvider lives above in main.tsx)
 * - Render the animated glass background behind all pages
 * - Reset scroll position on navigation
 *
 * Route content flows through <Outlet />. THEME_PROVIDER stays
 * in main.tsx so it wraps the router itself.
 */
export function GlobalLayout() {
  return (
    <FavoritesProvider>
      {/* Grid + warm blobs + content */}
      <GlassWrapper>
        <ScrollToTop />
        <Outlet />
      </GlassWrapper>
    </FavoritesProvider>
  );
}
