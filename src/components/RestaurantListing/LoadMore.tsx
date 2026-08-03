import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * LoadMore — animated "load more" control for infinite pagination.
 * Simulates a network delay via the parent (`loading` prop); shows a
 * spinner during the load and prevents double-clicks.
 */
export interface LoadMoreProps {
  onClick: () => void;
  loading: boolean;
  disabled?: boolean;
  label?: string;
}

export function LoadMore({
  onClick,
  loading,
  disabled = false,
  label = 'Load more restaurants',
}: LoadMoreProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-10 flex justify-center"
    >
      <Button
        variant="outline"
        size="lg"
        onClick={onClick}
        disabled={disabled || loading}
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" aria-hidden />
            Loading…
          </>
        ) : (
          label
        )}
      </Button>
    </motion.div>
  );
}
