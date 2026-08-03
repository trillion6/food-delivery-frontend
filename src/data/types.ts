/**
 * Domain types for the local mock data layer.
 * No backend, no API calls — these describe the shape of in-app data only.
 */

export type CuisineType =
  | 'Pizza'
  | 'Burger'
  | 'Chinese'
  | 'Indian'
  | 'Italian'
  | 'Healthy'
  | 'Cafe'
  | 'Desserts'
  | 'Fast Food'
  | 'Mexican'
  | 'Japanese';

export type PriceLevel = '$' | '$$' | '$$$';

export interface Restaurant {
  id: string;
  name: string;
  /** Short tagline shown on cards */
  tagline: string;
  cuisine: CuisineType[];
  /** Emoji used as logo placeholder (no external assets) */
  logo: string;
  /** Brand tint for logo + gradient overlays */
  tint: string;
  cover: string;
  rating: number;
  /** Number of ratings — drives "Top Rated" sorting */
  reviews: number;
  deliveryTime: number; // minutes
  distance: number; // km
  deliveryFee: number; // currency units
  /** Average price for two */
  avgPrice: PriceLevel;
  offers: string[]; // display strings, e.g. "50% OFF up to ₹150"
  isOpen: boolean;
  isVerified: boolean;
  isNew: boolean;
  isPremium: boolean;
  isVegetarian: boolean;
  /** Featured restaurants appear in the Promoted section */
  promoted?: boolean;
}

export type RestaurantFilterId =
  | 'pizza'
  | 'burger'
  | 'chinese'
  | 'indian'
  | 'italian'
  | 'healthy'
  | 'cafe'
  | 'desserts'
  | 'fast-food'
  | 'vegetarian'
  | 'non-veg'
  | 'open-now'
  | 'top-rated'
  | 'fast-delivery'
  | 'free-delivery'
  | 'new'
  | 'premium';

export interface RestaurantFilter {
  id: RestaurantFilterId;
  label: string;
  /** Matches against restaurant.cuisine or a boolean flag */
  match: (restaurant: Restaurant) => boolean;
}

export type SortId =
  | 'recommended'
  | 'rating'
  | 'fastest'
  | 'nearest'
  | 'popular'
  | 'price-asc'
  | 'price-desc'
  | 'newest';

export interface SortOption {
  id: SortId;
  label: string;
  compare: (a: Restaurant, b: Restaurant) => number;
}
