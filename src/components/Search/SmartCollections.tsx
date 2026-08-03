import { motion } from 'framer-motion';
import { MOCK_SMART_COLLECTIONS } from '@/data/searchMockData';

interface SmartCollectionsProps {
  onSelect: (collection: string) => void;
}

export function SmartCollections({ onSelect }: SmartCollectionsProps) {
  return (
    <div className="py-6">
      <div className="px-4 mb-4">
        <h3 className="font-display font-bold text-lg">Smart Collections</h3>
      </div>
      
      <div className="flex overflow-x-auto gap-4 px-4 pb-4 scrollbar-hide snap-x" style={{ scrollbarWidth: 'none' }}>
        {MOCK_SMART_COLLECTIONS.map((col, i) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 0.98 }}
            onClick={() => onSelect(col.title)}
            className="relative min-w-[280px] h-40 snap-center rounded-3xl overflow-hidden cursor-pointer group shadow-md"
          >
            <div className="absolute inset-0 bg-secondary">
              <img src={col.image} alt={col.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-5 w-full">
              <h4 className="font-display font-bold text-xl text-white leading-tight mb-1">{col.title}</h4>
              <p className="text-white/80 text-sm font-medium">{col.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
