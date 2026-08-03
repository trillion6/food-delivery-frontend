import { motion } from 'framer-motion';
import * as React from 'react';
import { MOCK_SEARCH_RESULTS } from '@/data/searchMockData';
import { SearchCard } from './SearchCard';

interface SearchResultsProps {
  query: string;
}

export function SearchResults({ query }: SearchResultsProps) {
  // Simple mock filtering logic based on the query string
  const results = React.useMemo(() => {
    if (!query) return [];
    const lowerQuery = query.toLowerCase();
    return MOCK_SEARCH_RESULTS.filter(item => 
      item.name.toLowerCase().includes(lowerQuery) || 
      item.description.toLowerCase().includes(lowerQuery)
    );
  }, [query]);

  if (results.length === 0) {
    return null; // The parent page will handle the empty state
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="px-4 py-6 pb-24"
    >
      <h3 className="font-display font-bold text-lg mb-4">
        Found {results.length} result{results.length !== 1 ? 's' : ''}
      </h3>

      <div className="flex flex-col gap-4">
        {results.map((result, i) => (
          <motion.div
            key={result.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <SearchCard result={result} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
