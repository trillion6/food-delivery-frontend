import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function TrackingHeader({ orderId }: { orderId: string }) {
  const navigate = useNavigate();

  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="absolute top-0 left-0 right-0 z-40 px-4 pt-safe-top pb-4 flex items-center justify-between pointer-events-auto"
    >
      <Button 
        variant="secondary" 
        size="icon" 
        onClick={() => navigate(-1)} 
        className="rounded-full bg-background/80 backdrop-blur-md shadow-sm border border-border/50"
      >
        <ArrowLeft className="size-5" />
      </Button>

      <div className="flex h-10 items-center justify-center rounded-full bg-background/80 px-5 backdrop-blur-md shadow-sm border border-border/50">
        <span className="font-display text-sm font-bold tracking-wider">ORDER #{orderId}</span>
      </div>

      <div className="flex gap-2">
        <Button 
          variant="secondary" 
          size="icon" 
          className="rounded-full bg-background/80 backdrop-blur-md shadow-sm border border-border/50"
        >
          <Share2 className="size-4" />
        </Button>
        <Button 
          variant="secondary" 
          size="icon" 
          className="rounded-full bg-background/80 backdrop-blur-md shadow-sm border border-border/50 text-primary"
        >
          <HelpCircle className="size-4" />
        </Button>
      </div>
    </motion.header>
  );
}
