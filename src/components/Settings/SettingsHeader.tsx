import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function SettingsHeader() {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-50 px-4 pt-12 pb-4 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate(-1)}
            className="text-muted-foreground hover:text-foreground transition-colors -ml-2"
          >
            <ChevronLeft className="size-6" />
          </Button>
          <motion.h1 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display text-2xl font-bold tracking-tight"
          >
            Settings
          </motion.h1>
        </div>
        
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="h-10 w-10 rounded-full overflow-hidden border-2 border-border/50 shadow-sm"
        >
          <img src="https://ui-avatars.com/api/?name=User&background=random" alt="Avatar" className="h-full w-full object-cover" />
        </motion.div>
      </div>
    </div>
  );
}
