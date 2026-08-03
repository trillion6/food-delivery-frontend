import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface ChefNoteProps {
  note?: {
    quote: string;
    author: string;
    avatar: string;
  };
}

/**
 * ChefNote — Beautiful quote card with glass effect.
 */
export function ChefNote({ note }: ChefNoteProps) {
  if (!note) return null;

  return (
    <div className="px-6 py-6 border-t border-border/50">
      <motion.div 
        whileHover={{ scale: 1.01 }}
        className="relative overflow-hidden rounded-3xl bg-secondary/40 p-6 border border-border/60"
      >
        <Quote className="absolute -top-2 -left-2 size-16 text-primary/10 rotate-180" />
        
        <div className="relative z-10 flex flex-col gap-4">
          <p className="font-serif text-lg italic text-foreground leading-relaxed">
            "{note.quote}"
          </p>
          <div className="flex items-center gap-3 mt-2">
            <img 
              src={note.avatar} 
              alt={note.author} 
              className="size-10 rounded-full object-cover border-2 border-background"
            />
            <span className="font-display font-bold text-sm text-muted-foreground">— {note.author}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
