import { motion } from 'framer-motion';
import { Copy, Share2, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as React from 'react';

export function ReferralCard() {
  const [copied, setCopied] = React.useState(false);
  const code = 'ALEX2026';

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="px-4 py-4">
      <motion.div
        whileHover={{ scale: 0.98 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-6 text-white shadow-lg"
      >
        <div className="absolute -right-10 -top-10 opacity-10">
          <Users className="size-40" />
        </div>

        <div className="relative z-10 flex flex-col gap-4">
          <div>
            <h3 className="font-display text-2xl font-bold">Invite & Earn</h3>
            <p className="text-white/80 text-sm mt-1 max-w-[200px]">
              Give your friends $10 off their first order and get $10 when they order.
            </p>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <div className="flex-1 flex items-center justify-between bg-white/20 rounded-xl px-4 py-3 backdrop-blur-md border border-white/10">
              <span className="font-mono font-bold tracking-widest">{code}</span>
              <button 
                onClick={handleCopy}
                className="text-white/80 hover:text-white transition-colors"
              >
                {copied ? <span className="text-xs font-bold text-green-300">Copied!</span> : <Copy className="size-5" />}
              </button>
            </div>
            
            <Button size="icon" className="h-[48px] w-[48px] rounded-xl bg-white text-purple-600 hover:bg-white/90 shrink-0">
              <Share2 className="size-5" />
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
