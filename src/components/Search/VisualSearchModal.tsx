import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ScanLine } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface VisualSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VisualSearchModal({ isOpen, onClose }: VisualSearchModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black"
        >
          {/* Simulated Camera Feed Background */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40 grayscale-[30%]">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          </div>

          <div className="relative z-10 flex h-full flex-col">
            <div className="flex items-center justify-between p-6">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onClose} 
                className="rounded-full bg-white/20 text-white hover:bg-white/30 backdrop-blur-md"
              >
                <X className="size-6" />
              </Button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-6">
              {/* Scanner Box */}
              <div className="relative h-64 w-64 md:h-80 md:w-80">
                {/* Corner markers */}
                <div className="absolute top-0 left-0 h-8 w-8 border-t-4 border-l-4 border-primary rounded-tl-xl" />
                <div className="absolute top-0 right-0 h-8 w-8 border-t-4 border-r-4 border-primary rounded-tr-xl" />
                <div className="absolute bottom-0 left-0 h-8 w-8 border-b-4 border-l-4 border-primary rounded-bl-xl" />
                <div className="absolute bottom-0 right-0 h-8 w-8 border-b-4 border-r-4 border-primary rounded-br-xl" />
                
                {/* Scanning line animation */}
                <motion.div
                  animate={{ y: [0, 250, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-0 right-0 h-1 bg-primary shadow-[0_0_15px_rgba(var(--primary),1)]"
                />

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <ScanLine className="size-16 text-white/30" />
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-12 text-center text-white"
              >
                <h3 className="font-display font-bold text-2xl mb-2">Point at food</h3>
                <p className="text-white/70">Our AI will identify the dish and find it nearby.</p>
              </motion.div>
            </div>

            <div className="p-8 flex justify-center">
              <Button size="icon" className="h-16 w-16 rounded-full bg-white text-black hover:bg-gray-200">
                <Camera className="size-8" />
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
