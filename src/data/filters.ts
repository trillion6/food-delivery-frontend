import type { RestaurantFilter, RestaurantFilterId, SortOption, SortId } from './types';

/**
 * Filter & sort definitions — pure, data-driven logic.
 *
 * Each filter knows how to match a restaurant; each sort knows how to
 * compare two. The listing page composes these together — no logic
 * lives in components (SOLID: single responsibility + open/closed).
 */

export const RESTAURANT_FILTERS: RestaurantFilter[] = [
  { id: 'pizza', label: 'Pizza', match: (r) => r.cuisine.includes('Pizza') },
  { id: 'burger', label: 'Burger', match: (r) => r.cuisine.includes('Burger') },
  { id: 'chinese', label: 'Chinese', match: (r) => r.cuisine.includes('Chinese') },
  { id: 'indian', label: 'Indian', match: (r) => r.cuisine.includes('Indian') },
  { id: 'italian', label: 'Italian', match: (r) => r.cuisine.includes('Italian') },
  { id: 'healthy', label: 'Healthy', match: (r) => r.cuisine.includes('Healthy') },
  { id: 'cafe', label: 'Cafe', match: (r) => r.cuisine.includes('Cafe') },
  { id: 'desserts', label: 'Desserts', match: (r) => r.cuisine.includes('Desserts') },
  { id: 'fast-food', label: 'Fast Food', match: (r) => r.cuisine.includes('Fast Food') },
  { id: 'vegetarian', label: 'Vegetarian', match: (r) => r.isVegetarian },
  { id: 'non-veg', label: 'Non-Veg', match: (r) => !r.isVegetarian },
  { id: 'open-now', label: 'Open Now', match: (r) => r.isOpen },
  { id: 'top-rated', label: 'Top Rated', match: (r) => r.rating >= 4.5 },
  { id: 'fast-delivery', label: 'Fast Delivery', match: (r) => r.deliveryTime <= 30 },
  { id: 'free-delivery', label: 'Free Delivery', match: (r) => r.deliveryFee === 0 },
  { id: 'new', label: 'New', match: (r) => r.isNew },
  { id: 'premium', label: 'Premium', match: (r) => r.isPremium },
];

export const SORT_OPTIONS: SortOption[] = [
  { id: 'recommended', label: 'Recommended', compare: () => 0 },
  { id: 'rating', label: 'Rating', compare: (a, b) => b.rating - a.rating },
  {
    id: 'fastest',
    label: 'Fastest Delivery',
    compare: (a, b) => a.deliveryTime - b.deliveryTime,
  },
  { id: 'nearest', label: 'Nearest', compare: (a, b) => a.distance - b.distance },
  { id: 'popular', label: 'Most Popular', compare: (a, b) => b.reviews - a.reviews },
  {
    id: 'price-asc',
    label: 'Price Low to High',
    compare: (a, b) => a.avgPrice.length - b.avgPrice.length,
  },
  {
    id: 'price-desc',
    label: 'Price High to Low',
    compare: (a, b) => b.avgPrice.length - a.avgPrice.length,
  },
  { id: 'newest', label: 'Newest', compare: (a, b) => Number(b.isNew) - Number(a.isNew) },
];

export function getFilterById(id: RestaurantFilterId): RestaurantFilter | undefined {
  return RESTAURANT_FILTERS.find((f) => f.id === id);
}

export function getSortById(id: SortId): SortOption | undefined {
  return SORT_OPTIONS.find((s) => s.id === id);
}
