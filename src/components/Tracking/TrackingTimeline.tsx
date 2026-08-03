import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { MOCK_TIMELINE } from '@/data/trackingMockData';

interface TrackingTimelineProps {
  currentStepIndex: number;
}

export function TrackingTimeline({ currentStepIndex }: TrackingTimelineProps) {
  return (
    <div className="relative pl-6 py-4">
      {/* Vertical Track */}
      <div className="absolute left-[33px] top-8 bottom-8 w-0.5 bg-border/50 rounded-full" />
      
      {/* Animated Progress Track */}
      <motion.div 
        className="absolute left-[33px] top-8 w-0.5 bg-primary rounded-full origin-top"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: currentStepIndex / (MOCK_TIMELINE.length - 1) }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        style={{ height: 'calc(100% - 4rem)' }}
      />

      <div className="flex flex-col gap-6">
        {MOCK_TIMELINE.map((step, index) => {
          const isCompleted = index <= currentStepIndex;
          const isActive = index === currentStepIndex;

          return (
            <div key={step.id} className="relative flex items-start gap-4">
              {/* Timeline Node */}
              <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-background">
                <motion.div
                  initial={false}
                  animate={{ 
                    backgroundColor: isCompleted ? 'var(--primary)' : 'transparent',
                    borderColor: isCompleted ? 'var(--primary)' : 'var(--border)',
                    scale: isActive ? 1.2 : 1
                  }}
                  className="flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors duration-300"
                >
                  {isCompleted && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      <Check className="size-3 text-white" />
                    </motion.div>
                  )}
                </motion.div>
                
                {/* Active Pulse Glow */}
                {isActive && (
                  <motion.div
                    animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute inset-0 rounded-full bg-primary/30 blur-[2px]"
                  />
                )}
              </div>

              {/* Content */}
              <div className={`flex flex-col pt-0.5 ${isCompleted ? 'opacity-100' : 'opacity-50'}`}>
                <div className="flex items-center justify-between w-full">
                  <span className={`font-bold ${isActive ? 'text-primary' : 'text-foreground'}`}>
                    {step.label}
                  </span>
                  {isCompleted && (
                    <span className="text-xs font-medium text-muted-foreground ml-4">
                      {step.time}
                    </span>
                  )}
                </div>
                <span className="text-sm text-muted-foreground mt-0.5">
                  {step.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
