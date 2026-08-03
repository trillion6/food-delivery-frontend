import { motion } from 'framer-motion';
import { BellOff } from 'lucide-react';

export function EmptyNotifications() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 20 }}
        className="h-32 w-32 rounded-full bg-secondary/50 flex items-center justify-center mb-6 relative"
      >
        <BellOff className="size-16 text-muted-foreground" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-display font-bold text-xl mb-2"
      >
        You're all caught up!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground max-w-[250px]"
      >
        No new notifications at the moment. We'll let you know when something arrives.
      </motion.p>
    </div>
  );
}
