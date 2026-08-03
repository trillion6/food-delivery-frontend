import { motion } from 'framer-motion';
import { Activity, ShoppingBag, Tag, Trophy } from 'lucide-react';
import { NOTIFICATION_STATS } from '@/data/notificationsMockData';

export function ActivitySummary() {
  return (
    <div className="px-4 py-6">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="size-5 text-primary" />
        <h3 className="font-display font-bold text-lg">Today's Activity</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-card border border-border/50 rounded-2xl p-4 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
              <ShoppingBag className="size-4" />
            </div>
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Orders</span>
          </div>
          <span className="text-2xl font-display font-bold">{NOTIFICATION_STATS.ordersTracked}</span>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-card border border-border/50 rounded-2xl p-4 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Tag className="size-4" />
            </div>
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Coupons</span>
          </div>
          <span className="text-2xl font-display font-bold">{NOTIFICATION_STATS.couponsReceived}</span>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-card border border-border/50 rounded-2xl p-4 shadow-sm col-span-2 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Trophy className="size-5" />
            </div>
            <div>
              <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider">Rewards Earned</span>
              <span className="block text-xl font-display font-bold">{NOTIFICATION_STATS.rewardsEarned}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
