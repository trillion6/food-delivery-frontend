import { motion } from 'framer-motion';

interface Ingredient {
  name: string;
  icon: string;
}

interface IngredientChipsProps {
  ingredients: Ingredient[];
}

/**
 * IngredientChips — Beautiful glass style ingredient chips with hover effects.
 */
export function IngredientChips({ ingredients }: IngredientChipsProps) {
  return (
    <div className="flex flex-col gap-4 px-6 py-4 border-t border-border/50">
      <h3 className="font-display text-lg font-bold text-foreground">Premium Ingredients</h3>
      <div className="flex flex-wrap gap-2">
        {ingredients.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -2, backgroundColor: 'hsl(var(--primary) / 0.1)' }}
            className="flex items-center gap-2 rounded-full border border-border/60 bg-secondary/30 px-3 py-1.5 backdrop-blur-sm transition-colors cursor-default"
          >
            <span className="text-base">{item.icon}</span>
            <span className="text-sm font-medium text-foreground">{item.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
