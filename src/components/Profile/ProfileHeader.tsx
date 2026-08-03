import { motion } from 'framer-motion';
import { Pencil } from 'lucide-react';
import { MOCK_USER } from '@/data/profileMockData';
import { Button } from '@/components/ui/button';

export function ProfileHeader() {
  return (
    <div className="relative overflow-hidden pt-12 pb-8 rounded-b-[2.5rem] bg-card border-b border-border/50 shadow-sm">
      {/* Dynamic Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/40 opacity-50" />
      
      {/* Decorative Blob */}
      <motion.div 
        animate={{ 
          rotate: [0, 90, 0],
          scale: [1, 1.1, 1] 
        }}
        transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
        className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"
      />

      <div className="relative z-10 flex flex-col items-center px-4 mt-6">
        {/* Avatar */}
        <div className="relative mb-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="h-28 w-28 rounded-full p-1 border border-border/50 bg-background/50 backdrop-blur-sm shadow-xl"
          >
            <div className="h-full w-full rounded-full overflow-hidden">
              <img src={MOCK_USER.avatar} alt={MOCK_USER.name} className="h-full w-full object-cover" />
            </div>
          </motion.div>
          
          {/* Animated Profile Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
            className="absolute -inset-2 rounded-full border border-dashed border-primary/30 pointer-events-none"
          />

          {/* Online Indicator */}
          {MOCK_USER.isOnline && (
            <div className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-4 border-card bg-green-500 shadow-sm" />
          )}

          {/* Edit Button */}
          <Button 
            size="icon" 
            className="absolute -bottom-2 -left-2 h-8 w-8 rounded-full shadow-md hover:scale-105 transition-transform"
          >
            <Pencil className="size-4" />
          </Button>
        </div>

        {/* Greeting */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <h2 className="font-display text-2xl font-bold">Hi, {MOCK_USER.name.split(' ')[0]}!</h2>
          <p className="text-muted-foreground">{MOCK_USER.username}</p>
        </motion.div>
      </div>
    </div>
  );
}
