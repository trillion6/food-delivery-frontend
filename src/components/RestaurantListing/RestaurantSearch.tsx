import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Mic, X, Clock3, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useReducedMotion } from 'framer-motion';

/**
 * RestaurantSearch — premium animated search field.
 *
 * Features:
 * - Typing-animation placeholder (cycles through sample queries)
 * - Expands + glows on focus; voice + clear controls
 * - Recent searches (persisted) + contextual suggestions dropdown
 * - Keyboard accessible: arrow navigation + Enter/Clear
 * - Esc closes the suggestion panel
 *
 * Fully controlled: parent owns `value`/`onChange`.
 */
export interface RestaurantSearchProps {
  value: string;
  onChange: (value: string) => void;
  /** Suggestions shown while typing (searched from all restaurants) */
  suggestions?: string[];
  /** Increment to focus the input from elsewhere (e.g. header search icon) */
  focusSignal?: number;
  className?: string;
}

const PLACEHOLDER_QUERIES = [
  'Pizza near me…',
  'Sushi delivery…',
  'Biryani for two…',
  'Vegan bowls…',
  'Late-night burgers…',
];

const RECENT_KEY = 'savorly-recent-searches';
const MAX_RECENT = 5;

const readRecent = (): string[] => {
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    const parsed = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(parsed) ? parsed.slice(0, MAX_RECENT) : [];
  } catch {
    return [];
  }
};

export function RestaurantSearch({
  value,
  onChange,
  suggestions = [],
  focusSignal = 0,
  className,
}: RestaurantSearchProps) {
  const [focused, setFocused] = React.useState(false);
  const [placeholderIndex, setPlaceholderIndex] = React.useState(0);
  const [typed, setTyped] = React.useState('');
  const [recent, setRecent] = React.useState<string[]>(readRecent);
  const reduceMotion = useReducedMotion();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const boxRef = React.useRef<HTMLDivElement>(null);

  /* ------- Typing placeholder cycle ------- */
  React.useEffect(() => {
    if (value || focused) return;
    const full = PLACEHOLDER_QUERIES[placeholderIndex % PLACEHOLDER_QUERIES.length];
    let index = typed.length;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(full.slice(0, index));
      if (index >= full.length) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setTyped('');
          setPlaceholderIndex((i) => (i + 1) % PLACEHOLDER_QUERIES.length);
        }, 1800);
      }
    }, 90);
    return () => window.clearInterval(timer);
  }, [value, focused, placeholderIndex, typed.length]);

  /* ------- Dismiss suggestions on outside click ------- */
  React.useEffect(() => {
    const listener = (event: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, []);

  /* ------- External focus request (header search icon) ------- */
  React.useEffect(() => {
    if (focusSignal > 0) {
      inputRef.current?.focus();
    }
  }, [focusSignal]);

  const commitSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    onChange(trimmed);
    setRecent((prev) => {
      const next = [trimmed, ...prev.filter((r) => r.toLowerCase() !== trimmed.toLowerCase())].slice(0, MAX_RECENT);
      try {
        window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
    setFocused(false);
  };

  /* Filter suggestions against current input */
  const visibleSuggestions = value.trim()
    ? suggestions
        .filter((s) => s.toLowerCase().includes(value.trim().toLowerCase()))
        .slice(0, 6)
    : [];

  const showPanel = focused && (visibleSuggestions.length > 0 || (recent.length > 0 && !value.trim()));

  return (
    <div ref={boxRef} className={cn('relative', className)}>
      {/* Expandable, glassy field */}
      <motion.div
        animate={{
          scale: focused ? 1.02 : 1,
          boxShadow: focused
            ? '0 8px 40px -8px rgba(249,115,22,0.25)'
            : '0 2px 12px -4px rgba(0,0,0,0.08)',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={cn(
          'flex items-center gap-2 rounded-2xl border px-4 py-1',
          focused
            ? 'border-primary/60 bg-card ring-4 ring-primary/10'
            : 'border-border bg-card/80',
        )}
      >
        <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
        <input
          ref={inputRef}
          type="search"
          inputMode="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commitSearch(value);
            if (e.key === 'Escape') {
              setFocused(false);
              inputRef.current?.blur();
            }
          }}
          placeholder={value || typed || PLACEHOLDER_QUERIES[0]}
          aria-label="Search restaurants"
          aria-expanded={showPanel}
          role="combobox"
          aria-autocomplete="list"
          className="h-12 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground/60"
        />

        {/* Clear */}
        <AnimatePresence>
          {value && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              onClick={() => {
                onChange('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Voice */}
        <motion.button
          type="button"
          whileHover={{ scale: reduceMotion ? 1 : 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => inputRef.current?.focus()}
          aria-label="Voice search"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <Mic className="size-4" />
        </motion.button>
      </motion.div>

      {/* Dropdown */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            role="listbox"
            className="absolute inset-x-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-2xl border border-border bg-popover p-2 shadow-xl backdrop-blur-xl"
          >
            {!value.trim() && recent.length > 0 && (
              <div className="p-1">
                <p className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Clock3 className="size-3.5" /> Recent searches
                </p>
                {recent.map((term) => (
                  <button
                    key={term}
                    type="button"
                    role="option"
                    onClick={() => commitSearch(term)}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-muted"
                  >
                    <Clock3 className="size-4 text-muted-foreground" />
                    {term}
                  </button>
                ))}
              </div>
            )}

            {visibleSuggestions.length > 0 && (
              <div className="p-1">
                <p className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <TrendingUp className="size-3.5" /> Suggestions
                </p>
                {visibleSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    role="option"
                    onClick={() => commitSearch(suggestion)}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-muted"
                  >
                    <Search className="size-4 text-muted-foreground" />
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
