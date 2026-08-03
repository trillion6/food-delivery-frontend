import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

interface AllergenBadgesProps {
  allergens: string[];
}

/**
 * AllergenBadges — Display badges for allergens.
 */
export function AllergenBadges({ allergens }: AllergenBadgesProps) {
  if (!allergens || allergens.length === 0) return null;

  return (
    <div className="flex flex-col gap-3 px-6 py-4 border-t border-border/50 bg-destructive/5 dark:bg-destructive/10">
      <div className="flex items-center gap-2">
        <ShieldAlert className="size-4 text-destructive" />
        <h3 className="font-display text-sm font-bold text-destructive uppercase tracking-wider">Allergen Information</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {allergens.map((allergen, index) => (
          <motion.div
            key={allergen}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="rounded-md bg-background px-2 py-1 text-xs font-semibold text-muted-foreground border border-border shadow-sm"
          >
            {allergen}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
