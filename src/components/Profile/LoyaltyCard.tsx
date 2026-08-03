import { motion } from 'framer-motion';
import { Crown, Sparkles } from 'lucide-react';
import { MOCK_LOYALTY } from '@/data/profileMockData';

export function LoyaltyCard() {
  const progressPercent = (MOCK_LOYALTY.points / MOCK_LOYALTY.nextTierPoints) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="px-4"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 to-black text-white p-6 shadow-xl shadow-black/20 dark:from-zinc-800 dark:to-zinc-950">
        {/* Shimmer Effect */}
        <motion.div
          animate={{ x: ['-100%', '200%'] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
          className="absolute inset-0 z-0 w-[50%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
        />

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Crown className="size-32" />
        </div>

        <div className="relative z-10 flex flex-col gap-6">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white/70 uppercase tracking-wider">Loyalty Tier</span>
              <div className="flex items-center gap-2 mt-1">
                <Crown className="size-6 text-yellow-400" />
                <h3 className="font-display text-2xl font-bold text-yellow-400">{MOCK_LOYALTY.tier}</h3>
              </div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md">
              <Sparkles className="size-5 text-yellow-400" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-end justify-between text-sm">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold">{MOCK_LOYALTY.points}</span>
                <span className="text-white/60">pts</span>
              </div>
              <span className="text-white/60">{MOCK_LOYALTY.nextTierPoints} pts to next tier</span>
            </div>

            {/* Progress Bar */}
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-yellow-500 to-yellow-300"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2 border-t border-white/10 overflow-x-auto scrollbar-hide">
            {MOCK_LOYALTY.benefits.map((benefit, i) => (
              <div key={i} className="flex shrink-0 items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
