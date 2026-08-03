import { motion } from 'framer-motion';
import { CheckCircle2, ChefHat, Bike, Home } from 'lucide-react';

export function DeliveryTimeline() {
  const steps = [
    { id: 1, label: 'Confirmed', icon: CheckCircle2, status: 'complete' },
    { id: 2, label: 'Preparing', icon: ChefHat, status: 'active' },
    { id: 3, label: 'On the way', icon: Bike, status: 'pending' },
    { id: 4, label: 'Delivered', icon: Home, status: 'pending' },
  ];

  return (
    <div className="px-4 py-6 border-t border-border/50">
      <h3 className="font-display text-base font-bold text-foreground mb-6">Delivery Estimate</h3>
      
      <div className="relative flex justify-between px-2">
        {/* Progress Line */}
        <div className="absolute top-5 left-6 right-6 h-1 rounded-full bg-secondary">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '33%' }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-full bg-primary rounded-full"
          />
        </div>

        {/* Steps */}
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isComplete = step.status === 'complete';
          const isActive = step.status === 'active';
          
          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className={`flex h-10 w-10 items-center justify-center rounded-full border-4 border-background transition-colors ${
                  isComplete || isActive ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                }`}
              >
                <Icon className="size-4" />
              </motion.div>
              <span className={`text-[10px] font-bold uppercase tracking-wide text-center ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
