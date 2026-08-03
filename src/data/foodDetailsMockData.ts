export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  image?: string;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface Option {
  id: string;
  name: string;
  price?: number;
  isPopular?: boolean;
}

export interface CustomizationGroup {
  id: string;
  name: string;
  required: boolean;
  maxSelections?: number;
  options: Option[];
}

export interface NutritionInfo {
  calories: string;
  protein: string;
  fat: string;
  carbs: string;
  sugar: string;
  fiber: string;
}

export interface FoodDetail {
  id: string;
  name: string;
  restaurantName: string;
  cuisine: string;
  shortDescription: string;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewsCount: number;
  preparationTime: string;
  spicyLevel: number;
  isVeg: boolean;
  isAvailable: boolean;
  images: string[];
  ingredients: Array<{ name: string; icon: string }>;
  allergens: string[];
  nutrition: NutritionInfo;
  chefNote?: { quote: string; author: string; avatar: string };
  customizations: CustomizationGroup[];
  addOns: AddOn[];
  relatedFoods: AddOn[];
  reviews: Review[];
  ratingDistribution: { [key: number]: number };
}

// Generate an extended mock data list for a single food item with deep details.
export const FOOD_DETAILS_MOCK: Record<string, FoodDetail> = {
  '123': {
    id: '123',
    name: 'Truffle Mushroom Burger',
    restaurantName: 'Gourmet Bites',
    cuisine: 'American • Burgers',
    shortDescription: 'Premium wagyu beef patty topped with wild mushrooms, melted gruyere cheese, and our signature black truffle mayo on a toasted brioche bun.',
    price: 18.50,
    discountPrice: 15.99,
    rating: 4.8,
    reviewsCount: 1245,
    preparationTime: '15-20 min',
    spicyLevel: 0,
    isVeg: false,
    isAvailable: true,
    images: [
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800'
    ],
    ingredients: [
      { name: 'Wagyu Beef', icon: '🥩' },
      { name: 'Wild Mushrooms', icon: '🍄' },
      { name: 'Gruyere', icon: '🧀' },
      { name: 'Truffle Mayo', icon: '🍶' },
      { name: 'Brioche Bun', icon: '🍞' }
    ],
    allergens: ['Contains Milk', 'Contains Gluten', 'Contains Egg'],
    nutrition: {
      calories: '850 kcal',
      protein: '45g',
      fat: '52g',
      carbs: '48g',
      sugar: '12g',
      fiber: '4g'
    },
    chefNote: {
      quote: "We source our truffles directly from Alba, Italy to ensure the most authentic and robust flavor profile in every bite.",
      author: "Chef Marco Pierre",
      avatar: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=200"
    },
    customizations: [
      {
        id: 'size',
        name: 'Size',
        required: true,
        maxSelections: 1,
        options: [
          { id: 's1', name: 'Single Patty', price: 0 },
          { id: 's2', name: 'Double Patty', price: 4.50, isPopular: true },
          { id: 's3', name: 'Triple Patty', price: 8.00 }
        ]
      },
      {
        id: 'extras',
        name: 'Extras',
        required: false,
        options: [
          { id: 'e1', name: 'Extra Cheese', price: 1.50 },
          { id: 'e2', name: 'Bacon', price: 2.00, isPopular: true },
          { id: 'e3', name: 'Caramelized Onions', price: 1.00 },
          { id: 'e4', name: 'Avocado', price: 2.50 }
        ]
      }
    ],
    addOns: [
      { id: 'a1', name: 'Truffle Fries', price: 6.50, image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=400' },
      { id: 'a2', name: 'Vanilla Shake', price: 5.00, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400' },
      { id: 'a3', name: 'Onion Rings', price: 4.50, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&q=80&w=400' }
    ],
    relatedFoods: [
      { id: 'r1', name: 'Classic Cheeseburger', price: 14.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400' },
      { id: 'r2', name: 'Spicy Chicken Sando', price: 15.50, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=400' }
    ],
    reviews: [
      {
        id: 'rev1',
        name: 'Sarah Jenkins',
        rating: 5,
        date: '2 days ago',
        text: 'Absolutely the best burger I have ever had. The truffle mayo is out of this world, and the meat was cooked to perfection.',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400'
      },
      {
        id: 'rev2',
        name: 'Michael Chen',
        rating: 4,
        date: '1 week ago',
        text: 'Great burger, very premium ingredients. A bit pricey but worth it for a treat. The bun held up nicely to all the juices.'
      }
    ],
    ratingDistribution: {
      5: 850,
      4: 300,
      3: 50,
      2: 25,
      1: 20
    }
  }
};

// Expose a helper to fetch the item (mocking an API call)
export const getFoodDetail = (id: string | undefined): FoodDetail | undefined => {
  if (!id) return FOOD_DETAILS_MOCK['123'];
  return FOOD_DETAILS_MOCK[id] || FOOD_DETAILS_MOCK['123'];
};
