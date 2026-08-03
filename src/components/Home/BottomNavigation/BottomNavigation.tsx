import { motion } from 'framer-motion';
import { Home, Search, Receipt, Heart, User } from 'lucide-react';
import * as React from 'react';
import { cn } from '@/lib/utils';

const TABS = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'search', icon: Search, label: 'Search' },
  { id: 'orders', icon: Receipt, label: 'Orders' },
  { id: 'wishlist', icon: Heart, label: 'Wishlist' },
  { id: 'profile', icon: User, label: 'Profile' },
];

/**
 * BottomNavigation — Premium floating tab bar with magnetic hover and active indicator.
 */
export function BottomNavigation() {
  const [activeTab, setActiveTab] = React.useState('home');

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-safe">
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.5 }}
        className="mb-4 mx-4 flex w-full max-w-sm items-center justify-between rounded-full border border-white/20 bg-background/70 px-4 py-3 backdrop-blur-xl shadow-xl shadow-black/5 dark:border-white/10 dark:bg-black/40"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative flex flex-col items-center justify-center gap-1 w-12 h-12 rounded-full transition-colors hover:text-primary outline-none"
              aria-label={tab.label}
            >
              <Icon
                className={cn(
                  'size-5 transition-all duration-300',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}
                strokeWidth={isActive ? 2.5 : 2}
              />
              
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute -bottom-1 h-1 w-1 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </motion.nav>
    </div>
  );
}
