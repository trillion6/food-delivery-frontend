export interface AddressType {
  id: string;
  label: 'Home' | 'Work' | 'Apartment' | 'Parents' | 'Other';
  fullAddress: string;
  phone: string;
  isDefault: boolean;
}

export interface PaymentMethodType {
  id: string;
  type: 'credit_card' | 'apple_pay' | 'google_pay' | 'upi' | 'cash';
  title: string;
  subtitle: string;
  iconType: string;
  cardDetails?: {
    last4: string;
    expiry: string;
    brand: 'visa' | 'mastercard' | 'amex';
  };
}

export const MOCK_ADDRESSES: AddressType[] = [
  {
    id: 'addr1',
    label: 'Home',
    fullAddress: '123 Innovation Drive, Apt 4B\nSilicon Valley, CA 94025',
    phone: '+1 (555) 123-4567',
    isDefault: true,
  },
  {
    id: 'addr2',
    label: 'Work',
    fullAddress: 'Tech Hub Building, Floor 12\nSan Francisco, CA 94105',
    phone: '+1 (555) 987-6543',
    isDefault: false,
  },
  {
    id: 'addr3',
    label: 'Parents',
    fullAddress: '456 Serenity Lane\nPalo Alto, CA 94301',
    phone: '+1 (555) 555-0199',
    isDefault: false,
  },
];

export const MOCK_PAYMENT_METHODS: PaymentMethodType[] = [
  {
    id: 'pm1',
    type: 'apple_pay',
    title: 'Apple Pay',
    subtitle: 'Fast and secure checkout',
    iconType: 'apple',
  },
  {
    id: 'pm2',
    type: 'credit_card',
    title: 'Axis Bank Credit Card',
    subtitle: 'Ends in 4242',
    iconType: 'credit_card',
    cardDetails: {
      last4: '4242',
      expiry: '12/28',
      brand: 'visa',
    },
  },
  {
    id: 'pm3',
    type: 'upi',
    title: 'Google Pay (UPI)',
    subtitle: 'user@okhdfcbank',
    iconType: 'upi',
  },
  {
    id: 'pm4',
    type: 'cash',
    title: 'Cash on Delivery',
    subtitle: 'Pay at your doorstep',
    iconType: 'cash',
  },
];

export const MOCK_TIPS = [
  { label: '₹0', value: 0 },
  { label: '₹20', value: 20 },
  { label: '₹50', value: 50 },
  { label: '₹100', value: 100 },
];
