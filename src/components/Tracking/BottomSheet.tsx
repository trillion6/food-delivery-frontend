import { motion, useDragControls } from 'framer-motion';
import { MOCK_CART_ITEMS } from '@/data/cartMockData';
import { DriverCard } from './DriverCard';
import { TrackingTimeline } from './TrackingTimeline';
import { WeatherCard } from './WeatherCard';
import { PromoCarousel } from './PromoCarousel';
import { OrderHelp } from './OrderHelp';

interface BottomSheetProps {
  currentStepIndex: number;
}

export function BottomSheet({ currentStepIndex }: BottomSheetProps) {
  const dragControls = useDragControls();

  return (
    <motion.div
      drag="y"
      dragControls={dragControls}
      dragConstraints={{ top: -400, bottom: 0 }}
      dragElastic={0.2}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute bottom-0 left-0 right-0 z-40 flex flex-col bg-background rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] border-t border-border/50 max-h-[85vh]"
    >
      {/* Drag Handle */}
      <div 
        className="w-full flex justify-center py-4 cursor-grab active:cursor-grabbing touch-none"
        onPointerDown={(e) => dragControls.start(e)}
      >
        <div className="h-1.5 w-12 rounded-full bg-border" />
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-8 space-y-8 scrollbar-hide">
        
        {/* Driver Profile */}
        <section>
          <DriverCard />
        </section>

        {/* Timeline */}
        <section>
          <h3 className="font-display font-bold text-xl mb-2 px-2">Track Order</h3>
          <TrackingTimeline currentStepIndex={currentStepIndex} />
        </section>

        {/* Order Items (Compact) */}
        <section>
          <h3 className="font-display font-bold text-xl mb-4 px-2">Order Details</h3>
          <div className="flex flex-col gap-3">
            {MOCK_CART_ITEMS.map(item => (
              <div key={item.id} className="flex items-center justify-between px-2">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-secondary overflow-hidden">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-sm">{item.name}</span>
                    <span className="text-xs text-muted-foreground">Qty: {item.quantity}</span>
                  </div>
                </div>
                <span className="font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Weather Status */}
        <section>
          <WeatherCard />
        </section>

        {/* Promotions */}
        <section>
          <PromoCarousel />
        </section>

        {/* Help */}
        <section>
          <OrderHelp />
        </section>

      </div>
    </motion.div>
  );
}
