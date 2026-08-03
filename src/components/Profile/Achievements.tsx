import { motion } from 'framer-motion';
import { MOCK_ACHIEVEMENTS } from '@/data/profileMockData';
import { Lock } from 'lucide-react';

export function Achievements() {
  return (
    <div className="px-4 py-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-xl">Achievements</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {MOCK_ACHIEVEMENTS.map((achievement, i) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: 'spring' }}
            className={`relative flex flex-col items-center gap-2 rounded-2xl border border-border/50 p-4 text-center ${
              achievement.unlocked ? 'bg-primary/5' : 'bg-secondary/50 grayscale opacity-70'
            }`}
          >
            {!achievement.unlocked && (
              <div className="absolute top-2 right-2">
                <Lock className="size-4 text-muted-foreground" />
              </div>
            )}
            
            <motion.div 
              whileHover={{ rotate: achievement.unlocked ? [0, -10, 10, 0] : 0, scale: achievement.unlocked ? 1.2 : 1 }}
              transition={{ duration: 0.5 }}
              className="text-4xl filter drop-shadow-sm"
            >
              {achievement.icon}
            </motion.div>
            
            <div className="flex flex-col gap-0.5">
              <span className="font-bold text-sm leading-tight">{achievement.title}</span>
              <span className="text-[10px] text-muted-foreground leading-tight">{achievement.description}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
