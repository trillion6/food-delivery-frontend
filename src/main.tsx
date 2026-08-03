import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/App';
import { ThemeProvider } from '@/contexts/ThemeContext';
import '@/index.css';

/**
 * Savorly — application entry point.
 *
 * Provider order matters:
 * 1. ThemeProvider — resolves + applies light/dark BEFORE render
 *    (prevents theme flash), sits above the router so every route
 *    can use useTheme().
 * 2. App — router + animated route transitions.
 */
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element #root not found in index.html');
}

createRoot(rootElement).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
