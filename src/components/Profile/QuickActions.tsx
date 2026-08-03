import { motion, type Variants } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Heart, 
  Ticket, 
  Wallet, 
  MapPin, 
  CreditCard,
  HeadphonesIcon,
  UserPlus
} from 'lucide-react';

const ACTIONS = [
  { icon: ShoppingBag, label: 'My Orders', route: '/orders' },
  { icon: Heart, label: 'Wishlist', route: '/wishlist' },
  { icon: Ticket, label: 'Coupons', route: '/coupons' },
  { icon: Wallet, label: 'Wallet', route: '/wallet' },
  { icon: MapPin, label: 'Addresses', route: '/addresses' },
  { icon: CreditCard, label: 'Payment', route: '/payment' },
  { icon: HeadphonesIcon, label: 'Support', route: '/support' },
  { icon: UserPlus, label: 'Invite', route: '/invite' },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' } }
};

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-4 gap-4 px-4 py-6"
    >
      {ACTIONS.map((action, i) => (
        <motion.button
          key={i}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(action.route)}
          className="flex flex-col items-center justify-center gap-2 group"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/50 border border-border/50 text-foreground shadow-sm transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
            <action.icon className="size-6 transition-transform group-hover:scale-110" />
          </div>
          <span className="text-xs font-medium text-center">{action.label}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}
