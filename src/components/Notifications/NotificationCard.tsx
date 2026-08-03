import { motion } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { Package, Tag, Trophy, CreditCard, User, Truck, Heart, Bell, Trash2, Archive } from 'lucide-react';
import * as React from 'react';
import type { NotificationItem } from '@/data/notificationsMockData';
import { useNavigate } from 'react-router-dom';

interface NotificationCardProps {
  notification: NotificationItem;
  onDismiss: (id: string) => void;
}

const getIcon = (type: string) => {
  switch (type) {
    case 'Order': return <Package className="size-5" />;
    case 'Offer': return <Tag className="size-5" />;
    case 'Reward': return <Trophy className="size-5" />;
    case 'Payment': return <CreditCard className="size-5" />;
    case 'Account': return <User className="size-5" />;
    case 'Delivery': return <Truck className="size-5" />;
    case 'Favorites': return <Heart className="size-5" />;
    default: return <Bell className="size-5" />;
  }
};

const getIconColor = (type: string, isUnread: boolean) => {
  if (!isUnread) return 'text-muted-foreground bg-secondary';
  switch (type) {
    case 'Order': return 'text-blue-500 bg-blue-500/10';
    case 'Offer': return 'text-emerald-500 bg-emerald-500/10';
    case 'Reward': return 'text-amber-500 bg-amber-500/10';
    case 'Payment': return 'text-purple-500 bg-purple-500/10';
    case 'Favorites': return 'text-red-500 bg-red-500/10';
    default: return 'text-primary bg-primary/10';
  }
};

export function NotificationCard({ notification, onDismiss }: NotificationCardProps) {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -100) {
      onDismiss(notification.id);
    } else if (info.offset.x > 100) {
      onDismiss(notification.id); // Also dismiss on right swipe for archive
    }
  };

  const handleClick = () => {
    if (isDragging) return;
    if (notification.link) {
      navigate(notification.link);
    }
  };

  return (
    <div className="relative mb-2 w-full overflow-hidden rounded-2xl bg-secondary/50">
      {/* Swipe Actions Background */}
      <div className="absolute inset-0 flex items-center justify-between px-6">
        <div className="flex items-center gap-2 text-primary font-bold">
          <Archive className="size-5" />
          <span>Archive</span>
        </div>
        <div className="flex items-center gap-2 text-red-500 font-bold">
          <span>Delete</span>
          <Trash2 className="size-5" />
        </div>
      </div>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.8}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={handleDragEnd}
        onClick={handleClick}
        whileHover={{ scale: 0.98 }}
        whileTap={{ scale: 0.95 }}
        className={`relative w-full rounded-2xl p-4 bg-card border shadow-sm transition-colors cursor-pointer z-10 ${
          notification.isUnread ? 'border-primary/20 bg-primary/5' : 'border-border/50'
        }`}
      >
        <div className="flex gap-4">
          <div className="shrink-0 relative">
            <div className={`h-12 w-12 rounded-full flex items-center justify-center ${getIconColor(notification.type, notification.isUnread)}`}>
              {getIcon(notification.type)}
            </div>
            {notification.isUnread && (
              <div className="absolute top-0 right-0 h-3 w-3 rounded-full bg-primary border-2 border-card" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-1">
              <h4 className={`font-bold truncate pr-4 ${notification.isUnread ? 'text-foreground' : 'text-foreground/80'}`}>
                {notification.title}
              </h4>
              <span className="text-xs font-medium text-muted-foreground whitespace-nowrap shrink-0">
                {notification.time}
              </span>
            </div>
            <p className={`text-sm line-clamp-2 ${notification.isUnread ? 'text-foreground/90 font-medium' : 'text-muted-foreground'}`}>
              {notification.description}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
