import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export function EmptyCart() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-6 text-center h-[70vh]">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 20 }}
        className="relative mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-primary/10"
      >
        <ShoppingBag className="size-16 text-primary" />
        {/* Animated spark/bounce effect */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute -right-2 top-0 h-6 w-6 rounded-full bg-primary"
        />
      </motion.div>

      <h2 className="font-display text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
      <p className="text-sm text-muted-foreground max-w-[250px] mb-8 leading-relaxed">
        Your cart is waiting for something delicious. Let's find some food!
      </p>

      <div className="flex w-full flex-col gap-3 max-w-sm">
        <Button 
          size="lg" 
          onClick={() => navigate('/restaurants')}
          className="w-full rounded-full h-14"
        >
          Browse Restaurants
          <ArrowRight className="ml-2 size-5" />
        </Button>
        <Button 
          variant="ghost"
          size="lg" 
          onClick={() => navigate('/home')}
          className="w-full rounded-full h-14"
        >
          Go Home
        </Button>
      </div>
    </div>
  );
}
