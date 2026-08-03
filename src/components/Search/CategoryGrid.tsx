import { motion } from 'framer-motion';
import { MOCK_POPULAR_CATEGORIES } from '@/data/searchMockData';

interface CategoryGridProps {
  onSelect: (category: string) => void;
}

export function CategoryGrid({ onSelect }: CategoryGridProps) {
  return (
    <div className="py-6 px-4">
      <h3 className="font-display font-bold text-lg mb-4">Popular Categories</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {MOCK_POPULAR_CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(cat.name)}
            className={`flex items-center gap-3 rounded-2xl bg-gradient-to-br ${cat.color} p-4 shadow-md text-white cursor-pointer overflow-hidden relative group`}
          >
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
            <div className="absolute -right-2 -bottom-2 text-6xl opacity-20 transform group-hover:scale-110 group-hover:-rotate-12 transition-transform">
              {cat.icon}
            </div>
            <div className="relative z-10">
              <span className="text-2xl">{cat.icon}</span>
            </div>
            <span className="relative z-10 font-bold tracking-wide">{cat.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
