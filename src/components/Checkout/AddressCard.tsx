import { motion, AnimatePresence } from 'framer-motion';
import { Home, Briefcase, Building, Heart, MapPin, Edit2, CheckCircle2 } from 'lucide-react';
import type { AddressType } from '@/data/checkoutMockData';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface AddressCardProps {
  address: AddressType;
  isSelected: boolean;
  onSelect: () => void;
}

const getIcon = (label: string) => {
  switch (label) {
    case 'Home': return Home;
    case 'Work': return Briefcase;
    case 'Apartment': return Building;
    case 'Parents': return Heart;
    default: return MapPin;
  }
};

export function AddressCard({ address, isSelected, onSelect }: AddressCardProps) {
  const Icon = getIcon(address.label);

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={cn(
        "relative cursor-pointer overflow-hidden rounded-3xl border p-5 transition-all",
        isSelected 
          ? "border-primary bg-primary/5 shadow-sm" 
          : "border-border bg-card hover:border-primary/30"
      )}
    >
      {/* Background Map Accents (Subtle) */}
      <div className="absolute right-0 top-0 h-full w-1/3 bg-secondary/30 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
          backgroundSize: '16px 16px'
        }} />
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-transparent to-card pointer-events-none" />

      <div className="relative z-10 flex gap-4">
        <div className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors",
          isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
        )}>
          <Icon className="size-6" />
        </div>

        <div className="flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-display font-bold text-foreground">{address.label}</span>
            {address.isDefault && (
              <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Default
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed mb-2">
            {address.fullAddress}
          </p>
          <span className="text-xs font-medium text-foreground">{address.phone}</span>
        </div>

        <div className="flex flex-col items-end justify-between">
          <AnimatePresence>
            {isSelected && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
              >
                <CheckCircle2 className="size-6 text-primary" />
              </motion.div>
            )}
          </AnimatePresence>
          <Button 
            variant="ghost" 
            size="icon" 
            className="size-8 rounded-full hover:bg-background/80"
            onClick={(e) => { e.stopPropagation(); /* edit handler */ }}
          >
            <Edit2 className="size-4 text-muted-foreground" />
          </Button>
        </div>
      </div>
      
      {/* Animated selection ring outline */}
      <AnimatePresence>
        {isSelected && (
          <motion.div
            layoutId="address-selection-ring"
            className="absolute inset-0 rounded-3xl border-2 border-primary pointer-events-none"
            initial={false}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
