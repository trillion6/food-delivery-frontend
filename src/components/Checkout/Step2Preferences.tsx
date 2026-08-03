import { motion} from 'framer-motion';
import { ShieldCheck, Info } from 'lucide-react';
import { DeliveryOptions } from '@/components/Cart/DeliveryOptions';
import { MOCK_DELIVERY_OPTIONS } from '@/data/cartMockData';
import { cn } from '@/lib/utils';

interface Step2PreferencesProps {
  selectedDeliveryId: string;
  onSelectDelivery: (id: string) => void;
  instructions: string;
  onChangeInstructions: (val: string) => void;
  isContactless: boolean;
  onToggleContactless: () => void;
}

export function Step2Preferences({
  selectedDeliveryId,
  onSelectDelivery,
  instructions,
  onChangeInstructions,
  isContactless,
  onToggleContactless
}: Step2PreferencesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-6 pb-6"
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-2xl font-bold text-foreground">Delivery Preferences</h2>
        <p className="text-sm text-muted-foreground">How would you like to receive your order?</p>
      </div>

      {/* Reused Delivery Options Component (wrapped for spacing) */}
      <div className="-mx-4 -mt-4 border-none">
        <DeliveryOptions 
          options={MOCK_DELIVERY_OPTIONS}
          selectedOptionId={selectedDeliveryId}
          onSelect={onSelectDelivery}
        />
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-display text-base font-bold text-foreground">Delivery Instructions</h3>
        <div className="relative">
          <textarea 
            value={instructions}
            onChange={(e) => onChangeInstructions(e.target.value)}
            placeholder="e.g., Ring the bell once, leave at the door..."
            className="w-full rounded-2xl bg-secondary/50 border border-border/50 p-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[100px] resize-none transition-all"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-2">
        <h3 className="font-display text-base font-bold text-foreground">Safety</h3>
        <motion.div
          whileTap={{ scale: 0.98 }}
          onClick={onToggleContactless}
          className={cn(
            "relative flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition-all",
            isContactless ? "border-green-500/50 bg-green-500/10" : "border-border bg-card hover:border-primary/30"
          )}
        >
          <div className="flex items-center gap-3">
            <div className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
              isContactless ? "bg-green-500 text-white" : "bg-secondary text-muted-foreground"
            )}>
              <ShieldCheck className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-foreground">Contactless Delivery</span>
              <span className="text-xs text-muted-foreground">Delivery partner will leave order at door</span>
            </div>
          </div>

          {/* Custom animated toggle */}
          <div className={cn(
            "relative flex h-6 w-11 items-center rounded-full transition-colors",
            isContactless ? "bg-green-500" : "bg-secondary-foreground/20"
          )}>
            <motion.div 
              layout
              className="absolute h-5 w-5 rounded-full bg-white shadow-sm"
              animate={{ x: isContactless ? 22 : 2 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </div>
        </motion.div>
        <div className="flex items-start gap-1.5 px-2 mt-1">
          <Info className="size-3.5 text-muted-foreground shrink-0 mt-0.5" />
          <p className="text-[11px] text-muted-foreground leading-snug">
            For contactless delivery, we recommend using online payment methods.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
