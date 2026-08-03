import { motion, AnimatePresence } from 'framer-motion';
import * as React from 'react';

const GREETINGS = [
  "What are you craving today?",
  "Looking for something spicy?",
  "Try something new today.",
  "Let's find your favorite meal."
];

export function AISearchGreeting() {
  const [greetingIndex, setGreetingIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative pt-20 pb-6 px-4 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/30 pointer-events-none" />
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      
      <div className="relative z-10 flex flex-col items-center text-center gap-4">
        {/* Animated Avatar / AI Core */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative h-16 w-16 rounded-3xl bg-gradient-to-tr from-primary to-purple-500 p-[2px] shadow-lg shadow-primary/20"
        >
          <div className="h-full w-full rounded-[22px] bg-background flex items-center justify-center overflow-hidden">
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20"
            />
            <span className="text-2xl filter drop-shadow-md relative z-10">✨</span>
          </div>
        </motion.div>

        {/* Typing Greeting */}
        <div className="h-8">
          <AnimatePresence mode="wait">
            <motion.h2
              key={greetingIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="font-display font-bold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70"
            >
              {GREETINGS[greetingIndex]}
            </motion.h2>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
