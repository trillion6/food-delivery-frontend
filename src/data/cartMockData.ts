export interface CartItemType {
  id: string;
  foodId: string;
  name: string;
  restaurantName: string;
  image: string;
  price: number;
  quantity: number;
  isVeg: boolean;
  customizationString: string;
  specialInstructions?: string;
}

export interface CouponType {
  id: string;
  code: string;
  description: string;
  discountAmount: number;
  type: 'fixed' | 'percentage';
  minOrder?: number;
}

export interface DeliveryOptionType {
  id: string;
  name: string;
  eta: string;
  cost: number;
  description: string;
}

export const MOCK_CART_ITEMS: CartItemType[] = [
  {
    id: 'ci1',
    foodId: '123',
    name: 'Truffle Mushroom Burger',
    restaurantName: 'Gourmet Bites',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400',
    price: 15.99,
    quantity: 2,
    isVeg: false,
    customizationString: 'Double Patty, Extra Cheese',
    specialInstructions: 'No onions please, extra truffle mayo on the side.'
  },
  {
    id: 'ci2',
    foodId: '124',
    name: 'Truffle Fries',
    restaurantName: 'Gourmet Bites',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=400',
    price: 6.50,
    quantity: 1,
    isVeg: true,
    customizationString: 'Large'
  }
];

export const MOCK_COUPONS: CouponType[] = [
  {
    id: 'cp1',
    code: 'WELCOME50',
    description: 'Get 50% off on your first order up to $10',
    discountAmount: 0.5,
    type: 'percentage'
  },
  {
    id: 'cp2',
    code: 'FREEDEL',
    description: 'Free delivery on orders above $20',
    discountAmount: 2.99,
    type: 'fixed',
    minOrder: 20
  },
  {
    id: 'cp3',
    code: 'SAVE20',
    description: 'Flat $20 off on premium restaurants',
    discountAmount: 20,
    type: 'fixed',
    minOrder: 50
  }
];

export const MOCK_DELIVERY_OPTIONS: DeliveryOptionType[] = [
  {
    id: 'do1',
    name: 'Standard',
    eta: '30-45 min',
    cost: 2.99,
    description: 'Normal delivery speed.'
  },
  {
    id: 'do2',
    name: 'Express',
    eta: '15-25 min',
    cost: 4.99,
    description: 'Priority delivery. Delivered first.'
  },
  {
    id: 'do3',
    name: 'Eco',
    eta: '45-60 min',
    cost: 0.99,
    description: 'Grouped delivery to reduce emissions.'
  }
];

export const MOCK_ADDRESS = {
  label: 'Home',
  address: '123 Innovation Drive, Silicon Valley, CA 94025',
  distance: '2.5 km',
  eta: '30 min'
};
