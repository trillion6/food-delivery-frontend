import { motion, AnimatePresence } from 'framer-motion';
import { Clock } from 'lucide-react';
import { ProgressRing } from './ProgressRing';

interface EtaCardProps {
  eta: string;
  status: string;
  progress: number;
}

export function EtaCard({ eta, status, progress }: EtaCardProps) {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="absolute top-24 left-4 right-4 z-30 flex items-center justify-between rounded-3xl bg-background/90 backdrop-blur-xl border border-border/50 p-4 shadow-lg pointer-events-auto"
    >
      <div className="flex items-center gap-4">
        <ProgressRing progress={progress} />
        
        <div className="flex flex-col">
          <AnimatePresence mode="popLayout">
            <motion.span 
              key={status}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-xs font-bold uppercase tracking-wider text-primary"
            >
              {status}
            </motion.span>
          </AnimatePresence>
          <div className="flex items-center gap-1.5 mt-0.5">
            <Clock className="size-4 text-muted-foreground" />
            <span className="font-display text-2xl font-extrabold leading-none">{eta}</span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col items-end">
        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Arriving In</span>
        <span className="font-bold text-foreground">12 min</span>
      </div>
    </motion.div>
  );
}
