import { motion } from 'framer-motion';
import * as React from 'react';
import { Plus } from 'lucide-react';
import { 
  MOCK_COLLECTIONS, 
  MOCK_FAVORITE_FOODS, 
  MOCK_FAVORITE_RESTAURANTS 
} from '@/data/wishlistMockData';

import { WishlistHeader } from '@/components/Wishlist/WishlistHeader';
import { WishlistFilters } from '@/components/Wishlist/WishlistFilters';
import { WishlistSort } from '@/components/Wishlist/WishlistSort';
import { CollectionCard } from '@/components/Wishlist/CollectionCard';
import { CollectionModal } from '@/components/Wishlist/CollectionModal';
import { FavoriteFoodCard } from '@/components/Wishlist/FavoriteFoodCard';
import { FavoriteRestaurantCard } from '@/components/Wishlist/FavoriteRestaurantCard';
import { RecentTimeline } from '@/components/Wishlist/RecentTimeline';
import { RecommendationFeed } from '@/components/Wishlist/RecommendationFeed';
import { CompareDrawer } from '@/components/Wishlist/CompareDrawer';
import { WishlistSkeleton } from '@/components/Wishlist/WishlistSkeleton';

export function WishlistPage() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [activeFilter, setActiveFilter] = React.useState('All');
  const [isCollectionModalOpen, setIsCollectionModalOpen] = React.useState(false);
  const [selectedForCompare, setSelectedForCompare] = React.useState<string[]>([]);

  React.useEffect(() => {
    // Simulate loading state for premium feel
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleCompare = (id: string) => {
    setSelectedForCompare(prev => {
      if (prev.includes(id)) {
        return prev.filter(itemId => itemId !== id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleClearCompare = () => {
    setSelectedForCompare([]);
  };

  // Get selected food objects
  const selectedFoods = MOCK_FAVORITE_FOODS.filter(food => selectedForCompare.includes(food.id));

  if (isLoading) {
    return <WishlistSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background">
      <WishlistHeader 
        totalItems={MOCK_FAVORITE_FOODS.length + MOCK_FAVORITE_RESTAURANTS.length} 
        totalCollections={MOCK_COLLECTIONS.length} 
      />
      
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md">
        <WishlistFilters activeFilter={activeFilter} onChange={setActiveFilter} />
        <div className="flex items-center justify-between px-4 pb-2">
          <span className="text-sm font-medium text-muted-foreground">
            {MOCK_COLLECTIONS.length} Collections
          </span>
          <WishlistSort />
        </div>
      </div>

      <div className="pb-32">
        {/* Collections Section */}
        {(activeFilter === 'All' || activeFilter === 'Collections') && (
          <section className="px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl">Your Collections</h2>
              <button 
                onClick={() => setIsCollectionModalOpen(true)}
                className="flex items-center gap-1 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
              >
                <Plus className="size-4" />
                New
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {MOCK_COLLECTIONS.map((collection, i) => (
                <motion.div
                  key={collection.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <CollectionCard collection={collection} />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Favorite Foods Section */}
        {(activeFilter === 'All' || activeFilter === 'Foods') && (
          <section className="px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl">Favorite Foods</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {MOCK_FAVORITE_FOODS.map((food, i) => (
                <motion.div
                  key={food.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="h-full"
                >
                  <FavoriteFoodCard 
                    food={food} 
                    isSelectedForCompare={selectedForCompare.includes(food.id)}
                    onToggleCompare={handleToggleCompare}
                  />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Favorite Restaurants Section */}
        {(activeFilter === 'All' || activeFilter === 'Restaurants') && (
          <section className="px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl">Favorite Spots</h2>
            </div>
            
            <div className="flex flex-col gap-4">
              {MOCK_FAVORITE_RESTAURANTS.map((restaurant, i) => (
                <motion.div
                  key={restaurant.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <FavoriteRestaurantCard restaurant={restaurant} />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Recently Added Timeline */}
        {(activeFilter === 'All' || activeFilter === 'Recently Added') && (
          <RecentTimeline />
        )}

        {/* Smart Recommendations */}
        {activeFilter === 'All' && (
          <RecommendationFeed />
        )}
      </div>

      <CollectionModal 
        isOpen={isCollectionModalOpen} 
        onClose={() => setIsCollectionModalOpen(false)} 
      />

      <CompareDrawer 
        selectedFoods={selectedFoods} 
        onRemove={handleToggleCompare}
        onClear={handleClearCompare}
      />
    </div>
  );
}
