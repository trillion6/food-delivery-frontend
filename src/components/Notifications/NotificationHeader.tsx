import { motion } from 'framer-motion';
import { Settings, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NotificationHeaderProps {
  unreadCount: number;
  onMarkAllRead: () => void;
}

export function NotificationHeader({ unreadCount, onMarkAllRead }: NotificationHeaderProps) {
  return (
    <div className="sticky top-0 z-50 px-4 pt-12 pb-4 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="flex items-center justify-between mb-1">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-display text-3xl font-bold tracking-tight flex items-center gap-2"
        >
          Inbox
          {unreadCount > 0 && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
            >
              {unreadCount}
            </motion.span>
          )}
        </motion.h1>
        
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onMarkAllRead}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <CheckCircle2 className="size-5" />
            </Button>
          )}
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <Settings className="size-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
