import { motion } from 'framer-motion';
import { MapPin, Edit2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MOCK_ADDRESS } from '@/data/cartMockData';

export function DeliveryAddress() {
  return (
    <div className="px-4 pt-6 pb-2">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="font-display text-lg font-bold text-foreground">Delivery To</h2>
      </div>

      <motion.div 
        whileHover={{ scale: 1.01 }}
        className="relative overflow-hidden rounded-3xl border border-border bg-card p-4 shadow-sm"
      >
        {/* Map Placeholder */}
        <div className="absolute right-0 top-0 h-full w-1/3 bg-secondary/50 overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
            backgroundSize: '16px 16px'
          }} />
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-transparent to-card" />

        <div className="relative z-10 flex w-2/3 flex-col gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MapPin className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-foreground">{MOCK_ADDRESS.label}</span>
              <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{MOCK_ADDRESS.address}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium">
              <Clock className="size-3 text-muted-foreground" />
              <span>{MOCK_ADDRESS.eta}</span>
            </div>
            <span className="text-xs font-medium text-muted-foreground">{MOCK_ADDRESS.distance}</span>
          </div>
        </div>

        <Button 
          variant="secondary" 
          size="icon" 
          className="absolute right-4 top-4 z-20 size-8 rounded-full shadow-sm hover:bg-primary hover:text-primary-foreground"
        >
          <Edit2 className="size-4" />
        </Button>
      </motion.div>
    </div>
  );
}
