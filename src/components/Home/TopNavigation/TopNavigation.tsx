import { motion } from 'framer-motion';
import { Bell, MapPin, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import * as React from 'react';

/**
 * TopNavigation — Sticky, blurred app bar for the Home page.
 */
export function TopNavigation() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled 
          ? 'bg-background/80 backdrop-blur-lg border-b border-border shadow-sm py-3' 
          : 'bg-transparent py-5'
      )}
    >
      <div className="mx-auto flex w-full max-w-(--container-page) items-center justify-between px-4 sm:px-6">
        {/* User Info & Location */}
        <div className="flex items-center gap-3">
          <div className="size-10 overflow-hidden rounded-full border-2 border-border/50 bg-secondary/50 shadow-inner">
            {/* Avatar placeholder */}
            <img 
              src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=f3f4f6" 
              alt="User Avatar"
              className="size-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              Deliver to
            </span>
            <div className="flex items-center gap-1 cursor-pointer hover:text-primary transition-colors">
              <span className="font-semibold text-sm">New York, NY</span>
              <MapPin className="size-3 text-primary" />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative text-foreground hover:bg-secondary/50 rounded-full">
            <Search className="size-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative text-foreground hover:bg-secondary/50 rounded-full">
            <Bell className="size-5" />
            <span className="absolute top-2 right-2.5 size-2 rounded-full bg-destructive border border-background"></span>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
