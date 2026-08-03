import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import type { NotificationItem } from '@/data/notificationsMockData';

interface RewardCardProps {
  notification: NotificationItem;
  onDismiss: (id: string) => void;
}

export function RewardCard({ notification}: RewardCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 0.98 }}
      className="relative w-full rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-1 mb-4 border border-amber-200 dark:border-amber-900 overflow-hidden cursor-pointer shadow-sm group"
    >
      <div className="absolute top-0 right-0 h-32 w-32 bg-amber-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 h-24 w-24 bg-orange-500/20 blur-2xl rounded-full" />
      
      <div className="relative bg-background/40 backdrop-blur-md rounded-xl p-4 flex gap-4 h-full border border-white/20">
        <div className="shrink-0 h-14 w-14 rounded-full bg-gradient-to-tr from-amber-400 to-orange-400 flex items-center justify-center text-white shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform">
          <Trophy className="size-6" />
        </div>
        <div className="flex-1 pt-1">
          <div className="flex justify-between items-start mb-1">
            <h4 className="font-bold text-foreground pr-2">{notification.title}</h4>
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400 whitespace-nowrap bg-amber-100 dark:bg-amber-900/50 px-2 py-0.5 rounded-full">New</span>
          </div>
          <p className="text-sm text-muted-foreground font-medium line-clamp-2">
            {notification.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
