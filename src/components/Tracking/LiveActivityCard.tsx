import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface LiveActivityCardProps {
  status: string;
}

export function LiveActivityCard({ status }: LiveActivityCardProps) {
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
      <div className="flex flex-col">
        <span className="text-xs font-medium text-primary-foreground/80 uppercase tracking-wider">Live Activity</span>
        <div className="h-6 overflow-hidden relative mt-0.5">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={status}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="font-display text-lg font-bold"
            >
              {status}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
        <Loader2 className="size-5 animate-spin" />
      </div>
    </div>
  );
}
