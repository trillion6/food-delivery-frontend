import { ChevronDown, HelpCircle, MapPin, XCircle, AlertTriangle } from 'lucide-react';
import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HELP_OPTIONS = [
  { icon: MapPin, label: 'Wrong Address?' },
  { icon: XCircle, label: 'Cancel Order' },
  { icon: AlertTriangle, label: 'Report Issue' }
];

export function OrderHelp() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="rounded-2xl border border-border/50 bg-card overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between p-4 text-left hover:bg-secondary/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground">
            <HelpCircle className="size-5" />
          </div>
          <span className="font-bold">Need Help with your order?</span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown className="size-5 text-muted-foreground" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-2 pt-0 flex flex-col gap-1">
              {HELP_OPTIONS.map((opt, i) => (
                <button 
                  key={i}
                  className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-secondary text-left transition-colors"
                >
                  <opt.icon className="size-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
