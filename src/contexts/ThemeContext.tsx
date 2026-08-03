import {
  createContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

/**
 * ThemeContext — dark mode for the whole app.
 *
 * Architecture:
 * - `theme` state can be 'light' | 'dark' | 'system'.
 * - `system` resolves against `prefers-color-scheme` and follows live
 *   OS changes (listener cleaned up on unmount).
 * - The resolved mode is applied to the `<html>` element as a `dark`
 *   class — this is what Tailwind's `@custom-variant dark` matches.
 * - Persisted to localStorage so the choice survives reloads.
 * - Rendered children stay hidden until the first resolve to avoid a
 *   flash of the wrong theme (FOUC).
 *
 * SOLID: single responsibility — this context owns theme ONLY.
 */

export type Theme = 'light' | 'dark' | 'system';
export type ResolvedTheme = Exclude<Theme, 'system'>;

interface ThemeContextValue {
  /** User preference: 'light' | 'dark' | 'system' */
  theme: Theme;
  /** Actual applied mode ('system' is resolved to light/dark) */
  resolvedTheme: ResolvedTheme;
  /** Convenience boolean for the resolved mode */
  isDark: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

interface ThemeProviderProps {
  children: ReactNode;
  /** Skip the FOUC-block when called during tests/SSR */
  noInitBlock?: boolean;
}

const STORAGE_KEY = 'savorly-theme';
const INITIAL_THEME: Theme = 'system';

const resolveSystemTheme = (): ResolvedTheme =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

/** Read the stored preference, fall back to 'system'. */
const getStoredTheme = (): Theme => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored;
    }
  } catch {
    // localStorage unavailable (private mode / SSR) — use default.
  }
  return INITIAL_THEME;
};

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);

export function ThemeProvider({
  children,
  noInitBlock = false,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => getStoredTheme());
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme | null>(
    noInitBlock ? resolveSystemTheme() : null,
  );

  /* Resolve + apply the theme whenever preference (or OS) changes. */
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (preferredTheme: Theme) => {
      const resolved: ResolvedTheme =
        preferredTheme === 'system'
          ? mediaQuery.matches
            ? 'dark'
            : 'light'
          : preferredTheme;

      setResolvedTheme(resolved);
      document.documentElement.classList.toggle('dark', resolved === 'dark');
      document.documentElement.style.colorScheme = resolved;
    };

    applyTheme(theme);

    /* Follow live OS theme changes while in 'system' mode. */
    if (theme === 'system') {
      const onChange = () => applyTheme('system');
      mediaQuery.addEventListener('change', onChange);
      return () => mediaQuery.removeEventListener('change', onChange);
    }
  }, [theme]);

  /* Persist the preference. */
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore write failures (private mode / quota).
    }
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolvedTheme: resolvedTheme ?? 'light',
      isDark: resolvedTheme === 'dark',
      setTheme: setThemeState,
      toggleTheme: () =>
        setThemeState((current) => (current === 'dark' ? 'light' : 'dark')),
    }),
    [theme, resolvedTheme],
  );

  /* Block rendering until the first theme apply (prevents FOUC). */
  if (resolvedTheme === null) return null;

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
