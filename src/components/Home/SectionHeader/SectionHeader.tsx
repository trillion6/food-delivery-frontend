import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  actionText?: string;
  onAction?: () => void;
  className?: string;
}

/**
 * SectionHeader — Reusable header for home page sections.
 */
export function SectionHeader({
  title,
  actionText,
  onAction,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('flex items-end justify-between px-4 sm:px-6 mb-4', className)}>
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="font-display text-xl font-bold tracking-tight text-foreground"
      >
        {title}
      </motion.h2>
      
      {actionText && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <Button
            variant="link"
            className="h-auto p-0 text-sm font-semibold text-primary hover:text-primary-hover gap-1"
            onClick={onAction}
          >
            {actionText} <ArrowRight className="size-4" />
          </Button>
        </motion.div>
      )}
    </div>
  );
}
