import { Link } from 'react-router-dom';
import { MapPinOff, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-32 h-32 mb-8"
      >
        <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
        <div className="absolute inset-4 bg-primary/20 rounded-full animate-pulse delay-150" />
        <div className="absolute inset-0 flex items-center justify-center">
          <MapPinOff className="size-12 text-primary" />
        </div>
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-3xl font-display font-bold mb-3 tracking-tight"
      >
        Lost your way?
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground max-w-[280px] mb-8"
      >
        We can't seem to find the page you're looking for. Let's get you back on track.
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Link to="/">
          <Button className="gap-2 rounded-xl h-12 px-8 shadow-lg shadow-primary/20">
            <ArrowLeft className="size-4" />
            Back to Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}

export default NotFoundPage;
