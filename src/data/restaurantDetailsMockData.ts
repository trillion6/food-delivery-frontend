export const RESTAURANT_DETAILS = {
  id: 'r1',
  name: 'The Rustic Eatery',
  cuisine: 'American • Burgers • Comfort Food',
  rating: 4.8,
  reviewCount: '1.2k',
  deliveryTime: '20-30 min',
  distance: '1.2 km',
  deliveryFee: 'Free',
  priceRange: '$$',
  isOpen: true,
  isVerified: true,
  coverImage: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
  logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=Rustic',
  tags: ['Top Rated', 'Fast Delivery', 'Great Packaging'],
  
  info: {
    hours: '10:00 AM - 11:00 PM',
    address: '123 Main Street, New York, NY 10001',
    phone: '+1 (555) 123-4567',
    deliveryPolicy: 'Contactless delivery available. Driver will leave order at your door.',
    minOrder: '$15.00',
    payments: ['Credit Card', 'Apple Pay', 'Google Pay'],
    about: "The Rustic Eatery brings the comfort of homemade American classics right to your door. We source our ingredients locally to ensure the freshest, highest quality meals.",
  }
};

export const RESTAURANT_OFFERS = [
  { id: 'o1', title: '20% OFF', description: 'Up to $5 • Valid on orders over $25', gradient: 'from-orange-500 to-red-500' },
  { id: 'o2', title: 'Free Dessert', description: 'With any main course purchase', gradient: 'from-purple-500 to-indigo-500' },
  { id: 'o3', title: 'Buy 1 Get 1', description: 'On all classic burgers', gradient: 'from-emerald-500 to-teal-500' },
];

export const MENU_CATEGORIES = [
  'Featured', 'Burgers', 'Sides', 'Salads', 'Desserts', 'Drinks'
];

export const MENU_ITEMS = [
  // Featured
  { id: 'm1', category: 'Featured', name: 'Truffle Mushroom Burger', description: 'Angus beef patty, Swiss cheese, roasted mushrooms, truffle mayo on a brioche bun.', price: 16.99, calories: '850 kcal', prepTime: '15 min', rating: 4.9, tags: ['Best Seller', 'Chef Special'], image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80', isVeg: false, spicyLevel: 0, hasCustomization: true },
  { id: 'm2', category: 'Featured', name: 'Loaded Sweet Potato Fries', description: 'Crispy sweet potato fries topped with pulled pork, jalapeños, and cheese sauce.', price: 9.99, calories: '620 kcal', prepTime: '10 min', rating: 4.7, tags: ['Trending', 'Spicy'], image: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=500&q=80', isVeg: false, spicyLevel: 2, hasCustomization: false },
  
  // Burgers
  { id: 'm3', category: 'Burgers', name: 'Classic Cheeseburger', description: 'Smashed beef patty, American cheese, lettuce, tomato, pickles, and house sauce.', price: 12.99, calories: '720 kcal', prepTime: '10 min', rating: 4.6, tags: [], image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80', isVeg: false, spicyLevel: 0, hasCustomization: true },
  { id: 'm4', category: 'Burgers', name: 'Spicy Crispy Chicken', description: 'Buttermilk fried chicken breast, spicy slaw, pickles, hot honey glaze.', price: 14.50, calories: '780 kcal', prepTime: '12 min', rating: 4.8, tags: ['Spicy'], image: 'https://images.unsplash.com/photo-1615887023516-9b6cb5964f69?auto=format&fit=crop&w=500&q=80', isVeg: false, spicyLevel: 3, hasCustomization: true },
  { id: 'm5', category: 'Burgers', name: 'Beyond Veggie Burger', description: 'Plant-based patty, vegan cheese, avocado, mixed greens, vegan mayo.', price: 15.99, calories: '640 kcal', prepTime: '12 min', rating: 4.5, tags: ['Healthy', 'New'], image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=500&q=80', isVeg: true, spicyLevel: 0, hasCustomization: true },
  { id: 'm6', category: 'Burgers', name: 'Double Bacon Smash', description: 'Two smashed patties, quadruple bacon, cheddar, grilled onions, BBQ sauce.', price: 18.99, calories: '1150 kcal', prepTime: '15 min', rating: 4.9, tags: ['Best Seller'], image: 'https://images.unsplash.com/photo-1594212586053-271d497e8cb3?auto=format&fit=crop&w=500&q=80', isVeg: false, spicyLevel: 0, hasCustomization: true },
  
  // Sides
  { id: 'm7', category: 'Sides', name: 'Crispy French Fries', description: 'Golden, thin-cut fries seasoned with sea salt.', price: 4.99, calories: '380 kcal', prepTime: '5 min', rating: 4.5, tags: [], image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80', isVeg: true, spicyLevel: 0, hasCustomization: false },
  { id: 'm8', category: 'Sides', name: 'Onion Rings', description: 'Beer-battered onion rings with a side of ranch dipping sauce.', price: 6.50, calories: '450 kcal', prepTime: '8 min', rating: 4.4, tags: [], image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=500&q=80', isVeg: true, spicyLevel: 0, hasCustomization: false },
  { id: 'm9', category: 'Sides', name: 'Mac & Cheese Bites', description: 'Deep-fried macaroni and cheese balls served with marinara.', price: 7.99, calories: '520 kcal', prepTime: '10 min', rating: 4.7, tags: ['New'], image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?auto=format&fit=crop&w=500&q=80', isVeg: true, spicyLevel: 0, hasCustomization: false },
  
  // Salads
  { id: 'm10', category: 'Salads', name: 'Grilled Chicken Caesar', description: 'Romaine lettuce, grilled chicken breast, parmesan, croutons, creamy Caesar dressing.', price: 11.99, calories: '480 kcal', prepTime: '10 min', rating: 4.6, tags: ['Healthy'], image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=500&q=80', isVeg: false, spicyLevel: 0, hasCustomization: true },
  { id: 'm11', category: 'Salads', name: 'Quinoa Bowl', description: 'Quinoa, roasted chickpeas, avocado, cherry tomatoes, kale, lemon vinaigrette.', price: 12.50, calories: '410 kcal', prepTime: '8 min', rating: 4.8, tags: ['Healthy', 'Vegan'], image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80', isVeg: true, spicyLevel: 0, hasCustomization: true },
  
  // Desserts
  { id: 'm12', category: 'Desserts', name: 'New York Cheesecake', description: 'Classic creamy cheesecake with a graham cracker crust and berry compote.', price: 6.99, calories: '550 kcal', prepTime: '2 min', rating: 4.9, tags: ['Best Seller'], image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=500&q=80', isVeg: true, spicyLevel: 0, hasCustomization: false },
  { id: 'm13', category: 'Desserts', name: 'Warm Chocolate Brownie', description: 'Fudgy brownie served warm with vanilla bean ice cream.', price: 7.50, calories: '680 kcal', prepTime: '5 min', rating: 4.8, tags: [], image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80', isVeg: true, spicyLevel: 0, hasCustomization: false },
  
  // Drinks
  { id: 'm14', category: 'Drinks', name: 'Craft Lemonade', description: 'Freshly squeezed lemons with a hint of mint and agave.', price: 3.99, calories: '120 kcal', prepTime: '2 min', rating: 4.7, tags: [], image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80', isVeg: true, spicyLevel: 0, hasCustomization: false },
  { id: 'm15', category: 'Drinks', name: 'Vanilla Milkshake', description: 'Thick hand-spun milkshake made with premium vanilla ice cream.', price: 5.99, calories: '450 kcal', prepTime: '5 min', rating: 4.6, tags: [], image: 'https://images.unsplash.com/photo-1572490122747-3968b75f85ea?auto=format&fit=crop&w=500&q=80', isVeg: true, spicyLevel: 0, hasCustomization: false },
];

export const REVIEWS = [
  { id: 'rv1', name: 'Sarah Jenkins', rating: 5, date: '2 days ago', text: 'Absolutely incredible burgers! The truffle mushroom burger is to die for. Delivery was fast and food was still hot.' },
  { id: 'rv2', name: 'Michael Chen', rating: 4, date: '1 week ago', text: 'Great food but fries were a bit soggy upon arrival. The double bacon smash is huge and very filling.' },
  { id: 'rv3', name: 'Emily Rodriguez', rating: 5, date: '2 weeks ago', text: 'My go-to spot for Friday nights. They never disappoint. Highly recommend the mac and cheese bites!' },
];

export const REVIEW_STATS = {
  average: 4.8,
  total: 1243,
  distribution: [
    { stars: 5, percentage: 80 },
    { stars: 4, percentage: 12 },
    { stars: 3, percentage: 5 },
    { stars: 2, percentage: 2 },
    { stars: 1, percentage: 1 },
  ]
};
