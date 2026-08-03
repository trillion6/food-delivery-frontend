import { useContext } from 'react';
import { ThemeContext } from '@/contexts/ThemeContext';

/**
 * `useTheme` — access theme state and controls from any component.
 *
 * Must be used inside `<ThemeProvider>` (it's mounted in `main.tsx`,
 * wrapping the whole app), otherwise it throws a descriptive error.
 *
 * @example
 * const { theme, setTheme, toggleTheme, isDark } = useTheme();
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error(
      'useTheme must be used within a <ThemeProvider>. Mount ThemeProvider in main.tsx around the app root.',
    );
  }
  return context;
}

/** Convenience: true when the current mode is dark. */
export function useIsDark(): boolean {
  return useTheme().isDark;
}
