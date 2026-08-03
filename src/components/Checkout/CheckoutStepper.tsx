import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface CheckoutStepperProps {
  currentStep: number;
  steps: string[];
}

export function CheckoutStepper({ currentStep, steps }: CheckoutStepperProps) {
  return (
    <div className="w-full px-6 py-4">
      <div className="relative flex items-center justify-between">
        {/* Background Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] w-full bg-secondary" />
        
        {/* Active Progress Line */}
        <motion.div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />

        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;

          return (
            <div key={step} className="relative z-10 flex flex-col items-center gap-2">
              <motion.div
                initial={false}
                animate={{
                  backgroundColor: isCompleted || isActive ? 'var(--primary)' : 'var(--secondary)',
                  borderColor: isActive ? 'var(--primary)' : 'transparent',
                  scale: isActive ? 1.2 : 1,
                }}
                className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors ${
                  isCompleted || isActive ? 'text-primary-foreground' : 'text-muted-foreground'
                }`}
                style={{
                  backgroundColor: isCompleted || isActive ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
                  borderColor: isActive ? 'hsl(var(--background))' : 'transparent',
                  boxShadow: isActive ? '0 0 0 2px hsl(var(--primary))' : 'none'
                }}
              >
                {isCompleted ? <Check className="size-3" /> : index + 1}
              </motion.div>
              {isActive && (
                <motion.span 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-8 w-max text-[10px] font-bold uppercase tracking-wider text-primary"
                >
                  {step}
                </motion.span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
