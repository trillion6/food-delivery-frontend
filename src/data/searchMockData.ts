export interface SearchResult {
  id: string;
  type: 'restaurant' | 'food';
  name: string;
  image: string;
  description: string;
  rating: number;
  deliveryTime: string;
  distance: string;
  price: string;
  priceLevel?: string;
  isVerified: boolean;
  hasOffer: boolean;
  offerText?: string;
}

export const MOCK_RECENT_SEARCHES = [
  'Pizza',
  'Burger',
  'Coffee',
  'Healthy Bowl',
  'Sushi',
  'Pasta'
];

export const MOCK_TRENDING_SEARCHES = [
  { id: '1', query: 'Cheese Pizza', count: '12.5K searches' },
  { id: '2', query: 'Butter Chicken', count: '8.2K searches' },
  { id: '3', query: 'Cold Coffee', count: '15K searches' },
  { id: '4', query: 'Biryani', count: '20K searches' },
];

export const MOCK_POPULAR_CATEGORIES = [
  { id: 'c1', name: 'Pizza', icon: '🍕', color: 'from-orange-400 to-red-500' },
  { id: 'c2', name: 'Burger', icon: '🍔', color: 'from-amber-400 to-orange-500' },
  { id: 'c3', name: 'Desserts', icon: '🍰', color: 'from-pink-400 to-rose-500' },
  { id: 'c4', name: 'Coffee', icon: '☕', color: 'from-stone-500 to-stone-700' },
  { id: 'c5', name: 'Healthy', icon: '🥗', color: 'from-green-400 to-emerald-600' },
  { id: 'c6', name: 'Chinese', icon: '🍜', color: 'from-red-500 to-red-700' },
  { id: 'c7', name: 'Indian', icon: '🍛', color: 'from-yellow-500 to-amber-600' },
  { id: 'c8', name: 'Italian', icon: '🍝', color: 'from-green-500 to-emerald-700' },
  { id: 'c9', name: 'Mexican', icon: '🌮', color: 'from-emerald-400 to-teal-500' },
  { id: 'c10', name: 'Japanese', icon: '🍣', color: 'from-rose-400 to-red-500' },
];

export const MOCK_SMART_COLLECTIONS = [
  { id: 'col1', title: 'Late Night Cravings', subtitle: 'Open until 3 AM', image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&q=80&w=800' },
  { id: 'col2', title: 'Healthy Choices', subtitle: 'Under 500 Calories', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800' },
  { id: 'col3', title: 'Budget Meals', subtitle: 'Under $10', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800' },
  { id: 'col4', title: "Chef's Picks", subtitle: 'Gourmet selections', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800' },
];

export const MOCK_SEARCH_RESULTS: SearchResult[] = [
  {
    id: 'r1',
    type: 'restaurant',
    name: 'Burger & Co.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500',
    description: 'American • Burgers • Fast Food',
    rating: 4.8,
    deliveryTime: '20-30 min',
    distance: '1.2 km',
    price: '',
    priceLevel: '$$',
    isVerified: true,
    hasOffer: true,
    offerText: '20% OFF'
  },
  {
    id: 'f1',
    type: 'food',
    name: 'Truffle Mushroom Burger',
    image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?auto=format&fit=crop&q=80&w=500',
    description: 'Burger & Co. • Contains Dairy',
    rating: 4.9,
    deliveryTime: '20-30 min',
    distance: '1.2 km',
    price: '$14.99',
    isVerified: false,
    hasOffer: false
  },
  {
    id: 'r2',
    type: 'restaurant',
    name: 'Mamma Mia Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=500',
    description: 'Italian • Pizza • Pasta',
    rating: 4.6,
    deliveryTime: '30-45 min',
    distance: '3.5 km',
    price: '',
    priceLevel: '$$$',
    isVerified: true,
    hasOffer: false
  },
  {
    id: 'f2',
    type: 'food',
    name: 'Margherita Pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=500',
    description: 'Mamma Mia Pizza • Vegetarian',
    rating: 4.7,
    deliveryTime: '30-45 min',
    distance: '3.5 km',
    price: '$18.00',
    isVerified: false,
    hasOffer: true,
    offerText: 'Free Delivery'
  },
  {
    id: 'r3',
    type: 'restaurant',
    name: 'The Salad Bar',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=500',
    description: 'Healthy • Vegan • Salads',
    rating: 4.9,
    deliveryTime: '15-25 min',
    distance: '0.8 km',
    price: '',
    priceLevel: '$$',
    isVerified: true,
    hasOffer: true,
    offerText: '10% OFF'
  },
  {
    id: 'f3',
    type: 'food',
    name: 'Quinoa Power Bowl',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500',
    description: 'The Salad Bar • Vegan • Gluten-Free',
    rating: 4.8,
    deliveryTime: '15-25 min',
    distance: '0.8 km',
    price: '$12.50',
    isVerified: false,
    hasOffer: false
  },
  {
    id: 'r4',
    type: 'restaurant',
    name: 'Sushi Master',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=500',
    description: 'Japanese • Sushi • Seafood',
    rating: 4.5,
    deliveryTime: '40-55 min',
    distance: '4.2 km',
    price: '',
    priceLevel: '$$$$',
    isVerified: false,
    hasOffer: false
  },
  {
    id: 'f4',
    type: 'food',
    name: 'Spicy Tuna Roll',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=500',
    description: 'Sushi Master • Contains Raw Fish',
    rating: 4.6,
    deliveryTime: '40-55 min',
    distance: '4.2 km',
    price: '$16.00',
    isVerified: false,
    hasOffer: false
  }
];

export const MOCK_DISCOVERY_RECOMMENDATIONS = [
  { title: 'Based on your orders', items: [MOCK_SEARCH_RESULTS[0], MOCK_SEARCH_RESULTS[2]] },
  { title: 'Trending nearby', items: [MOCK_SEARCH_RESULTS[1], MOCK_SEARCH_RESULTS[3]] },
];
