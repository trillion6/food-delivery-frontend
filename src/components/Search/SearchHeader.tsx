import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Mic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface SearchHeaderProps {
  onVoiceClick: () => void;
  isScrolled: boolean;
}

export function SearchHeader({ onVoiceClick, isScrolled }: SearchHeaderProps) {
  const navigate = useNavigate();

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-40 px-4 h-16 flex items-center justify-between transition-colors duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border/50 shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
          className="rounded-full bg-background/50 hover:bg-secondary backdrop-blur-sm"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <motion.h1 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: isScrolled ? 1 : 0, x: isScrolled ? 0 : -10 }}
          className="font-display font-bold text-lg"
        >
          Search
        </motion.h1>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-background/50 hover:bg-secondary backdrop-blur-sm"
        >
          <Clock className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onVoiceClick}
          className="rounded-full bg-background/50 hover:bg-secondary backdrop-blur-sm"
        >
          <Mic className="size-5" />
        </Button>
      </div>
    </motion.header>
  );
}
