import { motion, AnimatePresence } from 'framer-motion';
import { X, Image as ImageIcon } from 'lucide-react';
import * as React from 'react';
import { Button } from '@/components/ui/button';

interface CollectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EMOJIS = ['🍔', '🍕', '🥗', '☕', '🍰', '🍜', '🌮', '🥩', '🥑', '🍷'];
const GRADIENTS = [
  'from-orange-400 to-rose-500',
  'from-emerald-400 to-teal-500',
  'from-purple-500 to-indigo-600',
  'from-blue-400 to-cyan-500',
  'from-pink-400 to-fuchsia-500'
];

export function CollectionModal({ isOpen, onClose }: CollectionModalProps) {
  const [selectedEmoji, setSelectedEmoji] = React.useState('🍕');
  const [selectedGradient, setSelectedGradient] = React.useState(GRADIENTS[0]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-4 right-4 top-1/2 -translate-y-1/2 z-[100] rounded-3xl bg-background border border-border/50 shadow-2xl overflow-hidden max-w-md mx-auto"
          >
            {/* Header Cover */}
            <div className={`h-32 bg-gradient-to-br ${selectedGradient} relative flex items-center justify-center transition-colors duration-500`}>
              <div className="absolute top-4 right-4 flex gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-black/20 text-white hover:bg-black/40">
                  <ImageIcon className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 rounded-full bg-black/20 text-white hover:bg-black/40">
                  <X className="size-4" />
                </Button>
              </div>
              <span className="text-6xl drop-shadow-lg">{selectedEmoji}</span>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Collection Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Midnight Cravings" 
                  className="w-full text-xl font-bold bg-transparent border-b-2 border-border focus:border-primary outline-none py-2 transition-colors"
                />
              </div>

              <div className="mb-6">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Choose Icon</label>
                <div className="flex flex-wrap gap-2">
                  {EMOJIS.map(emoji => (
                    <button 
                      key={emoji}
                      onClick={() => setSelectedEmoji(emoji)}
                      className={`h-10 w-10 text-xl rounded-full transition-all ${selectedEmoji === emoji ? 'bg-primary/20 scale-110' : 'hover:bg-secondary'}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Theme Color</label>
                <div className="flex gap-3">
                  {GRADIENTS.map(grad => (
                    <button 
                      key={grad}
                      onClick={() => setSelectedGradient(grad)}
                      className={`h-10 w-10 rounded-full bg-gradient-to-br ${grad} transition-all border-2 ${selectedGradient === grad ? 'border-foreground scale-110' : 'border-transparent hover:scale-105'}`}
                    />
                  ))}
                </div>
              </div>

              <Button className="w-full h-14 rounded-full font-bold text-lg shadow-xl shadow-primary/20">
                Create Collection
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
