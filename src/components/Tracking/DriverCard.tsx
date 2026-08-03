import { Phone, MessageSquare, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MOCK_DRIVER } from '@/data/trackingMockData';
import { motion } from 'framer-motion';

export function DriverCard() {
  return (
    <div className="flex flex-col gap-4 p-4 rounded-3xl bg-card border border-border/50 shadow-sm">
      <div className="flex items-center gap-4">
        {/* Avatar with online indicator */}
        <div className="relative">
          <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-background shadow-md">
            <img src={MOCK_DRIVER.avatar} alt={MOCK_DRIVER.name} className="h-full w-full object-cover" />
          </div>
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-background bg-green-500"
          />
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col">
          <h3 className="font-display font-bold text-lg">{MOCK_DRIVER.name}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex items-center text-amber-500 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded-md">
              <Star className="size-3.5 fill-amber-500 mr-1" />
              {MOCK_DRIVER.rating}
            </div>
            <span>•</span>
            <span>{MOCK_DRIVER.vehicle}</span>
            <span>•</span>
            <span className="font-mono bg-secondary px-1.5 py-0.5 rounded-md text-foreground">{MOCK_DRIVER.vehicleNumber}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Button className="flex-1 rounded-full h-12 bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
          <Phone className="size-5 mr-2" />
          Call
        </Button>
        <Button className="flex-1 rounded-full h-12 bg-secondary text-foreground hover:bg-foreground hover:text-background transition-colors">
          <MessageSquare className="size-5 mr-2" />
          Message
        </Button>
      </div>
    </div>
  );
}
