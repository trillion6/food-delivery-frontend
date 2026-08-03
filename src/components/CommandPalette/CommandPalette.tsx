import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, Map, Heart, Bell, Settings, User, Command, CornerDownLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useKeyPress } from '@/hooks/useKeyPress';
import { Transitions } from '@/animations/motion-system';

export function CommandPalette() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const navigate = useNavigate();

  // Global toggle (Cmd/Ctrl + K)
  useKeyPress('k', () => setIsOpen(prev => !prev), 'metaKey');
  useKeyPress('k', () => setIsOpen(prev => !prev), 'ctrlKey'); // For Windows
  
  // Close on Escape
  useKeyPress('Escape', () => setIsOpen(false));

  const actions = [
    { id: 'home', title: 'Home', icon: <Home className="size-4" />, route: '/' },
    { id: 'restaurants', title: 'Browse Restaurants', icon: <Map className="size-4" />, route: '/restaurants' },
    { id: 'wishlist', title: 'Wishlist', icon: <Heart className="size-4" />, route: '/wishlist' },
    { id: 'notifications', title: 'Notifications', icon: <Bell className="size-4" />, route: '/notifications' },
    { id: 'profile', title: 'Profile', icon: <User className="size-4" />, route: '/profile' },
    { id: 'settings', title: 'Settings', icon: <Settings className="size-4" />, route: '/settings' },
    { id: 'portfolio', title: 'Portfolio Showcase', icon: <Command className="size-4 text-primary" />, route: '/portfolio' },
  ];

  const filteredActions = React.useMemo(() => {
    if (!searchQuery) return actions;
    return actions.filter(a => a.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery, actions]);

  // Reset index when query changes
  React.useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  // Arrow navigation
  useKeyPress('ArrowDown', () => {
    if (isOpen) {
      setSelectedIndex(prev => (prev < filteredActions.length - 1 ? prev + 1 : prev));
    }
  });

  useKeyPress('ArrowUp', () => {
    if (isOpen) {
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
    }
  });

  // Enter to select
  useKeyPress('Enter', () => {
    if (isOpen && filteredActions[selectedIndex]) {
      navigate(filteredActions[selectedIndex].route);
      setIsOpen(false);
      setSearchQuery('');
    }
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm"
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={Transitions.spring}
            className="fixed inset-x-4 top-[15vh] z-[101] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[600px]"
          >
            <div className="bg-card rounded-2xl border border-border shadow-2xl overflow-hidden flex flex-col max-h-[70vh]">
              
              {/* Search Input */}
              <div className="flex items-center px-4 py-3 border-b border-border/50 gap-3">
                <Search className="size-5 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  autoFocus
                  placeholder="What do you need?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-foreground text-lg placeholder:text-muted-foreground/50"
                />
                <div className="hidden md:flex items-center gap-1 text-[10px] text-muted-foreground font-mono bg-secondary px-1.5 py-1 rounded">
                  <span>ESC</span>
                </div>
              </div>

              {/* Results */}
              <div className="flex-1 overflow-y-auto p-2 scrollbar-hide">
                {filteredActions.length > 0 ? (
                  <div className="flex flex-col gap-1">
                    <p className="px-3 py-2 text-xs font-medium text-muted-foreground">Suggestions</p>
                    {filteredActions.map((action, index) => {
                      const isSelected = index === selectedIndex;
                      return (
                        <div
                          key={action.id}
                          onMouseEnter={() => setSelectedIndex(index)}
                          onClick={() => {
                            navigate(action.route);
                            setIsOpen(false);
                            setSearchQuery('');
                          }}
                          className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
                            isSelected ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-secondary/50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-1.5 rounded-md ${isSelected ? 'bg-primary-foreground/20' : 'bg-secondary'}`}>
                              {action.icon}
                            </div>
                            <span className="font-medium">{action.title}</span>
                          </div>
                          
                          {isSelected && (
                            <div className="flex items-center gap-2">
                              <span className="text-xs opacity-70">Jump to</span>
                              <CornerDownLeft className="size-4 opacity-70" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-8 text-center text-muted-foreground">
                    <p>No results found for "{searchQuery}"</p>
                  </div>
                )}
              </div>
              
              {/* Footer */}
              <div className="hidden md:flex items-center justify-between px-4 py-2 border-t border-border/50 bg-secondary/30 text-xs text-muted-foreground">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1"><kbd className="font-mono bg-background px-1.5 rounded border border-border shadow-sm">↑</kbd> <kbd className="font-mono bg-background px-1.5 rounded border border-border shadow-sm">↓</kbd> to navigate</span>
                  <span className="flex items-center gap-1"><kbd className="font-mono bg-background px-1.5 rounded border border-border shadow-sm">↵</kbd> to select</span>
                </div>
                <span>Savorly Command Palette</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
