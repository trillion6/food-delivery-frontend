export type NotificationType = 'Order' | 'Offer' | 'Reward' | 'Payment' | 'Account' | 'Delivery' | 'Favorites' | 'System';
export type NotificationPriority = 'high' | 'medium' | 'low';
export type NotificationGroup = 'Today' | 'Yesterday' | 'This Week' | 'Earlier';

export interface NotificationItem {
  id: string;
  type: NotificationType;
  group: NotificationGroup;
  title: string;
  description: string;
  time: string;
  isUnread: boolean;
  priority: NotificationPriority;
  icon?: string;
  image?: string;
  link?: string;
}

// Generate base diverse notifications
const baseNotifications: NotificationItem[] = [
  {
    id: 'n1',
    type: 'Order',
    group: 'Today',
    title: 'Order Arriving Soon!',
    description: 'Your order from Burger & Co. is 5 minutes away.',
    time: '5 min ago',
    isUnread: true,
    priority: 'high',
    link: '/tracking'
  },
  {
    id: 'n2',
    type: 'Reward',
    group: 'Today',
    title: 'Gold Tier Unlocked 🌟',
    description: 'Congratulations! You reached Gold Tier. Enjoy free delivery on weekends.',
    time: '2 hours ago',
    isUnread: true,
    priority: 'high'
  },
  {
    id: 'n3',
    type: 'Offer',
    group: 'Today',
    title: '50% Off Pizza Night 🍕',
    description: 'Use code PIZZA50 at Mamma Mia Pizza. Valid for the next 4 hours!',
    time: '4 hours ago',
    isUnread: false,
    priority: 'medium',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400'
  },
  {
    id: 'n4',
    type: 'Delivery',
    group: 'Yesterday',
    title: 'Order Delivered',
    description: 'Your order #8839 was delivered successfully. Enjoy your meal!',
    time: 'Yesterday at 8:30 PM',
    isUnread: false,
    priority: 'low'
  },
  {
    id: 'n5',
    type: 'Favorites',
    group: 'Yesterday',
    title: 'New item at Sushi Master',
    description: 'Your favorite restaurant added Dragon Roll to their menu.',
    time: 'Yesterday at 2:15 PM',
    isUnread: false,
    priority: 'low'
  },
  {
    id: 'n6',
    type: 'Payment',
    group: 'This Week',
    title: 'Payment Successful',
    description: 'Successfully charged $24.50 to Visa ending in 4242.',
    time: 'Tuesday',
    isUnread: false,
    priority: 'low'
  },
  {
    id: 'n7',
    type: 'System',
    group: 'This Week',
    title: 'App Update Available',
    description: 'Experience a faster checkout process with version 2.1.',
    time: 'Monday',
    isUnread: false,
    priority: 'low'
  },
  {
    id: 'n8',
    type: 'Offer',
    group: 'Earlier',
    title: '$10 Off Your Next Order',
    description: 'We miss you! Here is $10 off your next order above $30.',
    time: 'Last Week',
    isUnread: false,
    priority: 'medium'
  }
];

// Helper to bulk generate notifications to reach 100+
function generateMassNotifications(): NotificationItem[] {
  const result: NotificationItem[] = [...baseNotifications];
  const types: NotificationType[] = ['Order', 'Offer', 'Reward', 'Payment', 'Account', 'Delivery', 'Favorites', 'System'];
  
  for (let i = 9; i <= 120; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    result.push({
      id: `n${i}`,
      type,
      group: 'Earlier',
      title: `${type} Update #${i}`,
      description: `This is a generated historical notification for ${type.toLowerCase()} events.`,
      time: 'Last Month',
      isUnread: false,
      priority: 'low'
    });
  }
  return result;
}

export const MOCK_NOTIFICATIONS = generateMassNotifications();

export const NOTIFICATION_STATS = {
  todayTotal: 3,
  ordersTracked: 1,
  couponsReceived: 1,
  rewardsEarned: 1
};
