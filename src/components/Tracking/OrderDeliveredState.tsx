import { motion } from 'framer-motion';
import { PartyPopper, Star, RotateCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export function OrderDeliveredState() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-3xl px-6 pb-24"
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 15, stiffness: 100 }}
        className="flex h-32 w-32 items-center justify-center rounded-full bg-primary/20 mb-8 relative"
      >
        <PartyPopper className="size-16 text-primary" />
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 rounded-full border-4 border-primary/30"
        />
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-12"
      >
        <h1 className="font-display text-4xl font-extrabold mb-4">Delivered!</h1>
        <p className="text-lg text-muted-foreground max-w-[280px]">
          Your food has arrived. Hope you enjoy your meal!
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col gap-4 w-full max-w-sm"
      >
        <Button className="h-14 rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
          <Star className="size-5 mr-2" />
          Rate Order
        </Button>
        <Button variant="secondary" className="h-14 rounded-full text-lg font-bold hover:scale-[1.02] transition-transform bg-secondary">
          <RotateCcw className="size-5 mr-2" />
          Order Again
        </Button>
        <Button 
          variant="ghost" 
          onClick={() => navigate('/home')}
          className="h-14 rounded-full text-muted-foreground hover:text-foreground mt-2"
        >
          <Home className="size-5 mr-2" />
          Return Home
        </Button>
      </motion.div>
    </motion.div>
  );
}
