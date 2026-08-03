import { motion } from 'framer-motion';
import { History, Heart, Plus } from 'lucide-react';
import { MOCK_TIMELINE } from '@/data/wishlistMockData';

export function RecentTimeline() {
  return (
    <div className="py-6">
      <div className="px-4 mb-4 flex items-center gap-2">
        <History className="size-5 text-primary" />
        <h3 className="font-display font-bold text-lg">Recently Saved</h3>
      </div>

      <div className="flex overflow-x-auto gap-4 px-4 pb-4 scrollbar-hide snap-x" style={{ scrollbarWidth: 'none' }}>
        {MOCK_TIMELINE.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="min-w-[200px] snap-center flex flex-col gap-3 rounded-2xl bg-card border border-border/50 p-4 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
                {item.action.includes('Created') ? <Plus className="size-5" /> : <Heart className="size-5 fill-red-500 text-red-500" />}
              </div>
              <span className="text-xs font-medium text-muted-foreground">{item.time}</span>
            </div>
            
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">{item.action}</p>
              <h4 className="font-bold text-sm leading-tight line-clamp-2">{item.item}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
