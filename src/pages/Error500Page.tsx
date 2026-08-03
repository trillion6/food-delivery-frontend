import { motion } from 'framer-motion';
import { ServerCrash, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Error500Page() {
  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", damping: 20 }}
        className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mb-6"
      >
        <ServerCrash className="size-12 text-red-500" />
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-2xl font-display font-bold mb-3"
      >
        Oops! Something went wrong
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground max-w-sm mb-8"
      >
        We're experiencing a technical issue on our end. Please try reloading the page or check back in a few minutes.
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Button onClick={handleReload} className="gap-2 rounded-xl h-12 px-8">
          <RefreshCcw className="size-4" />
          Reload Page
        </Button>
      </motion.div>
    </div>
  );
}

export default Error500Page;
