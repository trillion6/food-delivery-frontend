export interface DriverType {
  name: string;
  rating: number;
  completedDeliveries: string;
  vehicle: string;
  vehicleNumber: string;
  avatar: string;
}

export interface TimelineStepType {
  id: string;
  label: string;
  description: string;
  time: string;
}

export interface WeatherType {
  condition: string;
  temp: string;
  traffic: string;
}

export const MOCK_DRIVER: DriverType = {
  name: 'Alex Johnson',
  rating: 4.9,
  completedDeliveries: '1.2k+',
  vehicle: 'Honda Activa',
  vehicleNumber: 'CA 1234',
  avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80'
};

export const MOCK_TIMELINE: TimelineStepType[] = [
  { id: '1', label: 'Order Confirmed', description: 'Your order has been received.', time: '12:30 PM' },
  { id: '2', label: 'Preparing', description: 'Restaurant is preparing your food.', time: '12:35 PM' },
  { id: '3', label: 'Picked Up', description: 'Alex has picked up your order.', time: '12:45 PM' },
  { id: '4', label: 'On The Way', description: 'Alex is on the way to your location.', time: '12:50 PM' },
  { id: '5', label: 'Nearby', description: 'Alex is almost there.', time: '12:58 PM' },
  { id: '6', label: 'Delivered', description: 'Enjoy your meal!', time: '1:00 PM' }
];

export const MOCK_WEATHER: WeatherType = {
  condition: 'Sunny',
  temp: '22°C',
  traffic: 'Traffic Normal'
};

export const MOCK_PROMOS = [
  { id: 'p1', title: 'Craving Dessert?', subtitle: 'Add ice cream for just $3', code: 'SWEET' },
  { id: 'p2', title: 'Next Order Offer', subtitle: 'Get 20% off your next meal', code: 'NEXT20' },
  { id: 'p3', title: 'Loyalty Points', subtitle: 'You earned 50 points on this order!', code: '' }
];

// Simple SVG path data for the animated route
export const MOCK_ROUTE_PATH = "M 50,50 L 150,50 L 150,150 L 250,150 L 250,250 L 350,250";

// Simplified path coordinates for the rider to animate along using framer-motion path interpolation
// Coordinates are roughly proportional to an 800x800 viewBox or similar
export const MOCK_RIDER_COORDS = [
  { x: 50, y: 50 },
  { x: 150, y: 50 },
  { x: 150, y: 150 },
  { x: 250, y: 150 },
  { x: 250, y: 250 },
  { x: 350, y: 250 }
];
