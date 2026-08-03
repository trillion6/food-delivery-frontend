import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { SearchHeader } from '@/components/Search/SearchHeader';
import { AISearchGreeting } from '@/components/Search/AISearchGreeting';
import { AnimatedSearchBar } from '@/components/Search/AnimatedSearchBar';
import { DiscoveryFeed } from '@/components/Search/DiscoveryFeed';
import { SearchResults } from '@/components/Search/SearchResults';
import { SearchSkeleton } from '@/components/Search/SearchSkeleton';
import { EmptySearch } from '@/components/Search/EmptySearch';
import { AdvancedFilters } from '@/components/Search/AdvancedFilters';
import { VoiceSearchModal } from '@/components/Search/VoiceSearchModal';
import { VisualSearchModal } from '@/components/Search/VisualSearchModal';
import { MOCK_SEARCH_RESULTS } from '@/data/searchMockData';

export function SearchPage() {
  const [query, setQuery] = React.useState('');
  const [isFocused, setIsFocused] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  
  // States
  const [isSearching, setIsSearching] = React.useState(false);
  const [showFilters, setShowFilters] = React.useState(false);
  const [showVoice, setShowVoice] = React.useState(false);
  const [showVisual, setShowVisual] = React.useState(false);

  // Handle scroll for header blur
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle mock search delay
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    
    if (val) {
      setIsSearching(true);
      const timer = setTimeout(() => setIsSearching(false), 800);
      return () => clearTimeout(timer);
    } else {
      setIsSearching(false);
    }
  };

  const handleSelectQuery = (q: string) => {
    setQuery(q);
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 800);
  };

  const hasResults = React.useMemo(() => {
    if (!query) return true;
    const lowerQuery = query.toLowerCase();
    return MOCK_SEARCH_RESULTS.some(item => 
      item.name.toLowerCase().includes(lowerQuery) || 
      item.description.toLowerCase().includes(lowerQuery)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-background relative">
      <SearchHeader 
        isScrolled={isScrolled} 
        onVoiceClick={() => setShowVoice(true)} 
      />

      <main className="pt-4">
        {/* Only show AI Greeting when idle (no query, not focused) */}
        <AnimatePresence>
          {!query && !isFocused && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <AISearchGreeting />
            </motion.div>
          )}
        </AnimatePresence>

        {/* When focused but no query, add some padding to push bar up */}
        {!query && isFocused && (
          <motion.div 
            initial={{ height: 0 }} 
            animate={{ height: 80 }} 
            className="w-full" 
          />
        )}

        <AnimatedSearchBar
          query={query}
          onChange={handleSearchChange}
          onClear={() => setQuery('')}
          isFocused={isFocused}
          setIsFocused={setIsFocused}
          onVoiceClick={() => setShowVoice(true)}
          onCameraClick={() => setShowVisual(true)}
        />

        <div className="mt-4">
          <AnimatePresence mode="wait">
            {!query ? (
              <motion.div key="discovery" exit={{ opacity: 0, y: -20 }}>
                <DiscoveryFeed onSelect={handleSelectQuery} />
              </motion.div>
            ) : isSearching ? (
              <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <SearchSkeleton />
              </motion.div>
            ) : !hasResults ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <EmptySearch query={query} onClear={() => setQuery('')} />
              </motion.div>
            ) : (
              <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <SearchResults query={query} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Floating Filter Button (only visible during active search with results) */}
      <AnimatePresence>
        {query && !isSearching && hasResults && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-0 right-0 flex justify-center z-40 pointer-events-none"
          >
            <Button
              onClick={() => setShowFilters(true)}
              className="rounded-full shadow-lg pointer-events-auto h-12 px-6 font-bold"
            >
              <SlidersHorizontal className="size-4 mr-2" />
              Filters
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AdvancedFilters isOpen={showFilters} onClose={() => setShowFilters(false)} />
      <VoiceSearchModal isOpen={showVoice} onClose={() => setShowVoice(false)} />
      <VisualSearchModal isOpen={showVisual} onClose={() => setShowVisual(false)} />
    </div>
  );
}
