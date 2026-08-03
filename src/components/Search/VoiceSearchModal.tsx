import { motion, AnimatePresence } from 'framer-motion';
import { Mic, X } from 'lucide-react';
import * as React from 'react';
import { Button } from '@/components/ui/button';

interface VoiceSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VoiceSearchModal({ isOpen, onClose }: VoiceSearchModalProps) {
  React.useEffect(() => {
    if (isOpen) {
      // Auto close mock logic
      const timer = setTimeout(() => onClose(), 5000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/80 backdrop-blur-xl"
        >
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose} 
            className="absolute top-6 right-6 text-white hover:bg-white/20 rounded-full"
          >
            <X className="size-6" />
          </Button>

          <div className="flex flex-col items-center text-white">
            <h2 className="font-display text-3xl font-bold mb-12">Listening...</h2>

            <div className="relative flex items-center justify-center h-48 w-48 mb-12">
              {/* Outer pulsing rings */}
              <motion.div
                animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0.2, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full bg-primary"
              />
              <motion.div
                animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0.2, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 1 }}
                className="absolute inset-0 rounded-full bg-primary"
              />
              
              {/* Center Mic */}
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-primary text-white shadow-[0_0_40px_rgba(var(--primary),0.5)]"
              >
                <Mic className="size-10" />
              </motion.div>
            </div>

            {/* Simulated sound waves */}
            <div className="flex items-center gap-1.5 h-12">
              {[...Array(9)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: ['20%', '100%', '20%'] }}
                  transition={{ 
                    duration: 0.5 + Math.random() * 0.5, 
                    repeat: Infinity, 
                    delay: i * 0.1,
                    ease: "easeInOut"
                  }}
                  className="w-1.5 bg-white rounded-full"
                  style={{ height: '20%' }}
                />
              ))}
            </div>
            
            <p className="mt-8 text-white/60">Try saying "Find me the best pizza"</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
