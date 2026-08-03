import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChefHat, Map as MapIcon } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { RESTAURANTS, PROMOTED_RESTAURANTS } from '@/data/restaurants';
import { RESTAURANT_FILTERS, getSortById } from '@/data/filters';
import type { RestaurantFilterId, SortId } from '@/data/types';
import { RestaurantSearch } from '@/components/RestaurantListing/RestaurantSearch';
import { RestaurantFilters } from '@/components/RestaurantListing/RestaurantFilters';
import { RestaurantSort } from '@/components/RestaurantListing/RestaurantSort';
import { RestaurantGrid } from '@/components/RestaurantListing/RestaurantGrid';
import { RestaurantList } from '@/components/RestaurantListing/RestaurantList';
import { RestaurantSkeleton } from '@/components/RestaurantListing/RestaurantSkeleton';
import { PromotedRestaurants } from '@/components/RestaurantListing/PromotedRestaurants';
import { MapPreview } from '@/components/RestaurantListing/MapPreview';
import { SectionHeader } from '@/components/RestaurantListing/SectionHeader';
import { LayoutToggle, type ListingLayout } from '@/components/RestaurantListing/LayoutToggle';
import { FilterSheet } from '@/components/RestaurantListing/FilterSheet';
import { FloatingFilter } from '@/components/RestaurantListing/FloatingFilter';
import { LoadMore } from '@/components/RestaurantListing/LoadMore';
import { ListingHeader } from '@/components/RestaurantListing/ListingHeader';
import { EmptyState } from '@/components/ui/empty-state';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import {
  DURATION,
  EASING,
  fadeIn,
  fadeUp,
  staggerContainer,
} from '@/constants/design-system';

/**
 * RestaurantListingPage — the "Explore Restaurants" experience.
 *
 * Layout (mobile-first):
 *   Sticky header → search → filter chips → count row → grid/list →
 *   load more → floating filter button + bottom sheet (mobile).
 *
 * Data flow (entirely local, no backend):
 *   - query/filters/sort/layout are local state
 *   - filtering + sorting are pure functions from src/data/filters
 *   - an initial skeleton shimmer simulates async "loading"
 *   - "Load more" reveals the next page of restaurants (pagination)
 */
export default function RestaurantListingPage() {
  usePageTitle('Restaurants');

  /* ---- State ---- */
  const [query, setQuery] = React.useState('');
  const [selectedFilters, setSelectedFilters] = React.useState<RestaurantFilterId[]>([]);
  const [sortId, setSortId] = React.useState<SortId>('recommended');
  const [layout, setLayout] = React.useState<ListingLayout>('grid');
  const [visibleCount, setVisibleCount] = React.useState(12);
  const [initialLoading, setInitialLoading] = React.useState(true);
  const [loadMoreLoading, setLoadMoreLoading] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [showFloatingFilter, setShowFloatingFilter] = React.useState(false);
  const [searchFocusSignal, setSearchFocusSignal] = React.useState(0);

  /* Suggestions = all restaurant names (for the search dropdown) */
  const suggestionNames = React.useMemo(
    () => RESTAURANTS.map((r) => r.name),
    [],
  );

  /* ---- Initial "loading" shimmer (simulated fetch) ---- */
  React.useEffect(() => {
    const timer = window.setTimeout(() => setInitialLoading(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  /* ---- Show the floating filter FAB after scrolling ---- */
  React.useEffect(() => {
    const onScroll = () => setShowFloatingFilter(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ---- Derived filtered + sorted list (pure data logic) ---- */
  const results = React.useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = RESTAURANTS.filter((restaurant) => {
      const matchesQuery =
        !normalized ||
        restaurant.name.toLowerCase().includes(normalized) ||
        restaurant.cuisine.some((c) => c.toLowerCase().includes(normalized));

      const matchesFilters = selectedFilters.every((filterId) => {
        const definition = RESTAURANT_FILTERS.find((f) => f.id === filterId);
        return definition ? definition.match(restaurant) : true;
      });

      return matchesQuery && matchesFilters;
    });

    const sort = getSortById(sortId);
    return sort ? [...filtered].sort(sort.compare) : filtered;
  }, [query, selectedFilters, sortId]);

  const visibleRestaurants = results.slice(0, visibleCount);
  const hasMore = visibleCount < results.length;
  const activeFilterCount = selectedFilters.length;

  /* ---- Handlers ---- */
  const toggleFilter = (id: RestaurantFilterId) =>
    setSelectedFilters((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );

  const clearFilters = () => setSelectedFilters([]);

  const loadMore = () => {
    setLoadMoreLoading(true);
    // Simulated network delay — no backend.
    window.setTimeout(() => {
      setVisibleCount((count) => count + 12);
      setLoadMoreLoading(false);
    }, 700);
  };

  const scrollToResults = () => {
    document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh pb-32">
      {/* Sticky glass header */}
      <ListingHeader
        onSearchClick={() => setSearchFocusSignal((signal) => signal + 1)}
        onFilterClick={() => setSheetOpen(true)}
        onMapClick={scrollToResults}
        activeFilterCount={activeFilterCount}
      />

      <main className="mx-auto w-full max-w-(--container-page) px-4 sm:px-6 lg:px-8">
        {/* ============ Search ============ */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="pt-6 sm:pt-8"
        >
          <RestaurantSearch
            value={query}
            onChange={setQuery}
            suggestions={suggestionNames}
            focusSignal={searchFocusSignal}
          />
        </motion.div>

        {/* ============ Filter chips (desktop wraps, mobile scrolls) ============ */}
        <RestaurantFilters
          filters={[
            'pizza',
            'burger',
            'chinese',
            'indian',
            'italian',
            'healthy',
            'cafe',
            'desserts',
            'fast-food',
            'vegetarian',
            'non-veg',
            'open-now',
            'top-rated',
            'fast-delivery',
            'free-delivery',
            'new',
            'premium',
          ]}
          selected={selectedFilters}
          onToggle={toggleFilter}
          className="mt-6"
        />

        {/* ============ Count + controls row ============ */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-border/70 py-4">
          <p className="text-sm text-muted-foreground">
            <span className="font-bold text-foreground">
              <AnimatedCounter to={results.length} />
            </span>{' '}
            restaurant{results.length === 1 ? '' : 's'} found
          </p>
          <div className="flex items-center gap-2.5">
            <LayoutToggle value={layout} onChange={setLayout} />
            <RestaurantSort value={sortId} onChange={setSortId} />
          </div>
        </div>

        {/* ============ Content ============ */}
        {initialLoading ? (
          /* Skeleton shimmer while "loading" */
          <div
            className={
              layout === 'grid'
                ? 'mt-8 grid grid-cols-1 gap-5 xs:grid-cols-2 sm:gap-6 xl:grid-cols-3'
                : 'mt-8 flex flex-col gap-4'
            }
            aria-busy="true"
            aria-label="Loading restaurants"
          >
            {Array.from({ length: layout === 'grid' ? 9 : 5 }).map((_, index) => (
              <RestaurantSkeleton key={index} layout={layout} />
            ))}
          </div>
        ) : results.length === 0 ? (
          /* Premium empty state */
          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mt-10">
            <EmptyState
              icon={ChefHat}
              title="No restaurants found"
              description={
                query
                  ? `Nothing matches “${query}” with the filters you picked. Try a different search or remove some filters.`
                  : 'No restaurants match the current filters. Try removing a few to broaden the search.'
              }
              actionLabel="Clear filters & search"
              onAction={() => {
                clearFilters();
                setQuery('');
              }}
            />
          </motion.div>
        ) : (
          /* Grid / List with stagger + layout morphing */
          <div id="results" className="mt-8 scroll-mt-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={layout}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: DURATION.base, ease: EASING.standard }}
              >
                {layout === 'grid' ? (
                  <RestaurantGrid restaurants={visibleRestaurants} />
                ) : (
                  <RestaurantList restaurants={visibleRestaurants} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* ============ Load more ============ */}
        {!initialLoading && hasMore && (
          <LoadMore
            onClick={loadMore}
            loading={loadMoreLoading}
            disabled={loadMoreLoading}
          />
        )}

        {/* ============ Promoted (editorial) ============ */}
        {!query && selectedFilters.length === 0 && (
          <motion.section
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="mt-20"
          >
            <SectionHeader
              title="Handpicked for you"
              subtitle="Chef-curated spots our reviewers love"
              icon={ChefHat}
            />
            <PromotedRestaurants restaurants={PROMOTED_RESTAURANTS} />
          </motion.section>
        )}

        {/* ============ Map preview ============ */}
        <motion.section
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-20"
        >
          <SectionHeader
            title="Near you"
            subtitle="Live in your neighbourhood"
            icon={MapIcon}
          />
          <MapPreview restaurants={RESTAURANTS} className="h-72 sm:h-80" />
        </motion.section>
      </main>

      {/* ============ Mobile floating filter + sheet ============ */}
      <FloatingFilter
        visible={showFloatingFilter}
        activeCount={activeFilterCount}
        onClick={() => setSheetOpen(true)}
      />
      <FilterSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        options={RESTAURANT_FILTERS.map((f) => f.id)}
        selected={selectedFilters}
        onToggle={toggleFilter}
        onClear={clearFilters}
      />
    </div>
  );
}
