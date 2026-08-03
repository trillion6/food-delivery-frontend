import { motion } from 'framer-motion';
import { Phone, MapPin, Globe, Share2 } from 'lucide-react';

const ACTIONS = [
  { id: 'call', icon: Phone, label: 'Call' },
  { id: 'directions', icon: MapPin, label: 'Directions' },
  { id: 'website', icon: Globe, label: 'Website' },
  { id: 'share', icon: Share2, label: 'Share' },
];

/**
 * RestaurantActions — Quick action buttons.
 */
export function RestaurantActions() {
  return (
    <div className="mt-6 flex w-full justify-between gap-2 px-4 sm:px-6 max-w-(--container-page) mx-auto">
      {ACTIONS.map((action, i) => {
        const Icon = action.icon;
        return (
          <motion.button
            key={action.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center justify-center gap-2 flex-1 rounded-2xl bg-secondary/50 py-3 transition-colors hover:bg-secondary"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background shadow-sm">
              <Icon className="size-5 text-foreground" />
            </div>
            <span className="text-xs font-semibold text-muted-foreground">{action.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
