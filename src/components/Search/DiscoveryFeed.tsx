import { motion } from 'framer-motion';
import { RecentSearches } from './RecentSearches';
import { TrendingSearches } from './TrendingSearches';
import { CategoryGrid } from './CategoryGrid';
import { SmartCollections } from './SmartCollections';
import { MOCK_DISCOVERY_RECOMMENDATIONS } from '@/data/searchMockData';
import { SearchCard } from './SearchCard';

interface DiscoveryFeedProps {
  onSelect: (query: string) => void;
}

export function DiscoveryFeed({ onSelect }: DiscoveryFeedProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col pb-24"
    >
      <RecentSearches onSelect={onSelect} />
      <TrendingSearches onSelect={onSelect} />
      <SmartCollections onSelect={onSelect} />
      <CategoryGrid onSelect={onSelect} />

      {/* Discovery Recommendations */}
      {MOCK_DISCOVERY_RECOMMENDATIONS.map((section, i) => (
        <div key={i} className="py-6 px-4">
          <h3 className="font-display font-bold text-lg mb-4">{section.title}</h3>
          <div className="flex flex-col gap-4">
            {section.items.map(item => (
              <SearchCard key={item.id} result={item} />
            ))}
          </div>
        </div>
      ))}
    </motion.div>
  );
}
