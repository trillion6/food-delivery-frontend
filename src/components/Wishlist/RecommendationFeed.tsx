import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { MOCK_RECOMMENDATIONS } from '@/data/wishlistMockData';
import { FavoriteRestaurantCard } from './FavoriteRestaurantCard';

export function RecommendationFeed() {
  return (
    <div className="py-6 flex flex-col gap-8 pb-32">
      {MOCK_RECOMMENDATIONS.map((section, idx) => (
        <div key={idx} className="px-4">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="size-5 text-primary" />
            <h3 className="font-display font-bold text-lg">{section.title}</h3>
          </div>
          
          <div className="flex flex-col gap-4">
            {section.items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <FavoriteRestaurantCard restaurant={item} />
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
