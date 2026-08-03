import { motion, AnimatePresence } from 'framer-motion';
import * as React from 'react';
import { MOCK_NOTIFICATIONS } from '@/data/notificationsMockData';
import type { NotificationItem, NotificationGroup as GroupType } from '@/data/notificationsMockData';

import { NotificationHeader } from '@/components/Notifications/NotificationHeader';
import { SearchBar } from '@/components/Notifications/SearchBar';
import { FilterBar } from '@/components/Notifications/FilterBar';
import { ActivitySummary } from '@/components/Notifications/ActivitySummary';
import { NotificationGroup } from '@/components/Notifications/NotificationGroup';
import { NotificationCard } from '@/components/Notifications/NotificationCard';
import { OfferCard } from '@/components/Notifications/OfferCard';
import { RewardCard } from '@/components/Notifications/RewardCard';
import { NotificationSkeleton } from '@/components/Notifications/NotificationSkeleton';
import { EmptyNotifications } from '@/components/Notifications/EmptyNotifications';

export function NotificationsPage() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [notifications, setNotifications] = React.useState<NotificationItem[]>([]);
  const [activeFilter, setActiveFilter] = React.useState('All');
  const [searchQuery, setSearchQuery] = React.useState('');

  React.useEffect(() => {
    // Simulate premium loading state
    const timer = setTimeout(() => {
      setNotifications(MOCK_NOTIFICATIONS);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isUnread: false })));
  };

  const filteredNotifications = React.useMemo(() => {
    let result = notifications;

    // Apply filter
    if (activeFilter !== 'All') {
      if (activeFilter === 'Unread') {
        result = result.filter(n => n.isUnread);
      } else if (activeFilter === 'Orders') {
        result = result.filter(n => n.type === 'Order' || n.type === 'Delivery');
      } else if (activeFilter === 'Offers') {
        result = result.filter(n => n.type === 'Offer');
      } else if (activeFilter === 'Rewards') {
        result = result.filter(n => n.type === 'Reward');
      } else if (activeFilter === 'Payments') {
        result = result.filter(n => n.type === 'Payment');
      } else if (activeFilter === 'System') {
        result = result.filter(n => n.type === 'System' || n.type === 'Account');
      }
    }

    // Apply search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(n => 
        n.title.toLowerCase().includes(q) || 
        n.description.toLowerCase().includes(q)
      );
    }

    return result;
  }, [notifications, activeFilter, searchQuery]);

  const groupedNotifications = React.useMemo(() => {
    const groups: Record<GroupType, NotificationItem[]> = {
      'Today': [],
      'Yesterday': [],
      'This Week': [],
      'Earlier': []
    };

    filteredNotifications.forEach(n => {
      groups[n.group].push(n);
    });

    return groups;
  }, [filteredNotifications]);

  const unreadCount = notifications.filter(n => n.isUnread).length;

  if (isLoading) {
    return <NotificationSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <NotificationHeader unreadCount={unreadCount} onMarkAllRead={handleMarkAllRead} />
      
      <div className="sticky top-[88px] z-40 bg-background/95 backdrop-blur-md pb-2">
        <SearchBar query={searchQuery} setQuery={setSearchQuery} />
        <FilterBar activeFilter={activeFilter} onChange={setActiveFilter} />
      </div>

      <ActivitySummary />

      <div className="mt-4">
        <AnimatePresence>
          {filteredNotifications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EmptyNotifications />
            </motion.div>
          ) : (
            <>
              {(Object.entries(groupedNotifications) as [GroupType, NotificationItem[]][]).map(([groupName, items]) => {
                if (items.length === 0) return null;
                
                return (
                  <NotificationGroup key={groupName} title={groupName}>
                    <AnimatePresence mode="popLayout">
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95, height: 0, marginBottom: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.type === 'Offer' ? (
                            <OfferCard notification={item} onDismiss={handleDismiss} />
                          ) : item.type === 'Reward' ? (
                            <RewardCard notification={item} onDismiss={handleDismiss} />
                          ) : (
                            <NotificationCard notification={item} onDismiss={handleDismiss} />
                          )}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </NotificationGroup>
                );
              })}
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
