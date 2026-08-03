/**
 * Centralized Domain Models for Savorly.
 * These interfaces should be used across all components and data fetching layers
 * to ensure strict type safety and consistency.
 */

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  reviews: string;
  deliveryTime: string;
  deliveryFee: string;
  tags: string[];
  image: string;
  isFavorite?: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
  calories?: string;
  allergens?: string[];
}

export interface CartItem extends FoodItem {
  cartItemId: string; // Unique ID for the cart instance, separate from the product ID
  quantity: number;
  customizations?: Record<string, string | string[]>;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  memberSince: string;
  loyaltyPoints: number;
  loyaltyTier: 'Silver' | 'Gold' | 'Platinum';
}

export interface OrderStatus {
  id: string;
  status: 'pending' | 'preparing' | 'delivering' | 'delivered';
  estimatedDeliveryTime: string;
  items: CartItem[];
  total: number;
  courier?: {
    name: string;
    phone: string;
    image: string;
    vehicle: string;
  };
}
