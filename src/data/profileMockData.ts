export const MOCK_USER = {
  name: 'Alex Johnson',
  username: '@alexj',
  email: 'alex.johnson@example.com',
  phone: '+1 (555) 123-4567',
  memberSince: 'Oct 2023',
  avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=300&q=80',
  isOnline: true,
};

export const MOCK_LOYALTY = {
  tier: 'Diamond',
  points: 4850,
  nextTierPoints: 5000,
  benefits: ['Free Delivery', 'Priority Support', 'Exclusive Offers']
};

export const MOCK_STATS = [
  { label: 'Total Orders', value: 142, suffix: '' },
  { label: 'Money Saved', value: 340, prefix: '$' },
  { label: 'Places Visited', value: 45, suffix: '' },
  { label: 'Delivery Dist.', value: 120, suffix: 'mi' }
];

export const MOCK_RECENT_ORDERS = [
  {
    id: 'ORD-78291',
    restaurant: 'Burger King',
    items: 'Whopper Meal, Onion Rings',
    status: 'Delivered',
    date: 'Today, 1:00 PM',
    amount: 24.50,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'ORD-78290',
    restaurant: 'Sushi Roku',
    items: 'Spicy Tuna Roll, Miso Soup',
    status: 'Delivered',
    date: 'Yesterday, 8:00 PM',
    amount: 42.00,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'ORD-78285',
    restaurant: 'Sweetgreen',
    items: 'Kale Caesar, Kombucha',
    status: 'Cancelled',
    date: 'Aug 1, 12:30 PM',
    amount: 18.50,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=200&q=80'
  }
];

export const MOCK_FAVORITE_RESTAURANTS = [
  {
    id: 'r1',
    name: 'Taco Bell',
    rating: 4.8,
    type: 'Mexican',
    deliveryTime: '15-25 min',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'r2',
    name: 'Starbucks',
    rating: 4.9,
    type: 'Coffee',
    deliveryTime: '10-20 min',
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'r3',
    name: 'Shake Shack',
    rating: 4.7,
    type: 'Burger',
    deliveryTime: '20-30 min',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80'
  }
];

export const MOCK_SAVED_ADDRESSES = [
  { id: 'a1', label: 'Home', address: '123 Main St, Apt 4B, New York, NY 10001', type: 'home' },
  { id: 'a2', label: 'Office', address: '456 Market St, Fl 10, New York, NY 10004', type: 'work' },
];

export const MOCK_PAYMENT_METHODS = [
  { id: 'p1', type: 'Apple Pay', last4: '', brand: 'apple' },
  { id: 'p2', type: 'Credit Card', last4: '4242', brand: 'visa' },
  { id: 'p3', type: 'Credit Card', last4: '5555', brand: 'mastercard' },
];

export const MOCK_ACHIEVEMENTS = [
  { id: 'ac1', title: 'Food Explorer', description: 'Ordered from 20 different places.', icon: '🌍', unlocked: true },
  { id: 'ac2', title: 'Coffee Addict', description: 'Ordered coffee 10 days in a row.', icon: '☕', unlocked: true },
  { id: 'ac3', title: 'Night Owl', description: 'Ordered food after 1 AM.', icon: '🦉', unlocked: true },
  { id: 'ac4', title: 'Health Nut', description: 'Order 5 salads.', icon: '🥗', unlocked: false },
];

export const MOCK_SUPPORT_FAQS = [
  { question: 'Where is my order?', answer: 'You can track your active orders by visiting the Live Tracking screen via your cart or active order notification.' },
  { question: 'How do I cancel my order?', answer: 'You can cancel your order within the first 60 seconds after placing it from the order details page.' },
  { question: 'I received the wrong item', answer: 'Please use the Live Chat option below and we will issue a refund or replacement immediately.' },
  { question: 'How do loyalty points work?', answer: 'You earn 10 points for every $1 spent. Points can be redeemed for discounts on future orders.' },
];
