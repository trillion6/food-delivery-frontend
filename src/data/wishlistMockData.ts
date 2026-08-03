export interface WishlistCollection {
  id: string;
  title: string;
  emoji: string;
  itemCount: number;
  lastUpdated: string;
  images: string[];
  gradient: string;
}

export interface FavoriteFood {
  id: string;
  name: string;
  restaurant: string;
  restaurantId: string;
  image: string;
  price: string;
  rating: number;
  calories: string;
  prepTime: string;
  popularity: string;
  collection: string;
}

export interface FavoriteRestaurant {
  id: string;
  name: string;
  logo: string;
  coverImage: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  offer?: string;
}

export const MOCK_COLLECTIONS: WishlistCollection[] = [
  {
    id: 'c1',
    title: 'Weekend Treats',
    emoji: '🎉',
    itemCount: 12,
    lastUpdated: '2 days ago',
    images: [
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400'
    ],
    gradient: 'from-orange-400 to-rose-500'
  },
  {
    id: 'c2',
    title: 'Healthy Meals',
    emoji: '🥗',
    itemCount: 8,
    lastUpdated: '1 week ago',
    images: [
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'
    ],
    gradient: 'from-emerald-400 to-teal-500'
  },
  {
    id: 'c3',
    title: 'Date Night',
    emoji: '🍷',
    itemCount: 5,
    lastUpdated: '3 weeks ago',
    images: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400'
    ],
    gradient: 'from-purple-500 to-indigo-600'
  },
  {
    id: 'c4',
    title: 'Coffee Spots',
    emoji: '☕',
    itemCount: 15,
    lastUpdated: 'Just now',
    images: [
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400'
    ],
    gradient: 'from-stone-500 to-stone-700'
  }
];

export const MOCK_FAVORITE_FOODS: FavoriteFood[] = [
  {
    id: 'f1',
    name: 'Truffle Mushroom Burger',
    restaurant: 'Burger & Co.',
    restaurantId: '1',
    image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=500',
    price: '$14.99',
    rating: 4.8,
    calories: '650 kcal',
    prepTime: '15 min',
    popularity: 'Very High',
    collection: 'Weekend Treats'
  },
  {
    id: 'f2',
    name: 'Spicy Salmon Roll',
    restaurant: 'Sushi Master',
    restaurantId: '2',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=500',
    price: '$16.50',
    rating: 4.9,
    calories: '320 kcal',
    prepTime: '20 min',
    popularity: 'High',
    collection: 'Date Night'
  },
  {
    id: 'f3',
    name: 'Quinoa Power Bowl',
    restaurant: 'The Salad Bar',
    restaurantId: '3',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500',
    price: '$12.00',
    rating: 4.7,
    calories: '410 kcal',
    prepTime: '10 min',
    popularity: 'Medium',
    collection: 'Healthy Meals'
  },
  {
    id: 'f4',
    name: 'Margherita Pizza',
    restaurant: 'Mamma Mia',
    restaurantId: '4',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500',
    price: '$18.00',
    rating: 4.6,
    calories: '800 kcal',
    prepTime: '25 min',
    popularity: 'Very High',
    collection: 'Weekend Treats'
  }
];

export const MOCK_FAVORITE_RESTAURANTS: FavoriteRestaurant[] = [
  {
    id: 'r1',
    name: 'Mamma Mia Pizza',
    logo: 'https://ui-avatars.com/api/?name=MM&background=random',
    coverImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    cuisine: 'Italian • Pizza',
    rating: 4.8,
    deliveryTime: '30-45 min',
    offer: 'Free Delivery'
  },
  {
    id: 'r2',
    name: 'Sushi Master',
    logo: 'https://ui-avatars.com/api/?name=SM&background=random',
    coverImage: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800',
    cuisine: 'Japanese • Sushi',
    rating: 4.9,
    deliveryTime: '40-55 min'
  }
];

export const MOCK_TIMELINE = [
  { id: 't1', action: 'Saved to Date Night', item: 'Spicy Salmon Roll', time: '2 hours ago' },
  { id: 't2', action: 'Created Collection', item: 'Coffee Spots', time: 'Yesterday' },
  { id: 't3', action: 'Saved to Healthy Meals', item: 'Quinoa Power Bowl', time: '3 days ago' },
];

export const MOCK_RECOMMENDATIONS = [
  {
    title: 'Because you like Italian',
    items: MOCK_FAVORITE_RESTAURANTS
  }
];
