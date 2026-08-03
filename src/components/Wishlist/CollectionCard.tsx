import { motion } from 'framer-motion';
import { MoreHorizontal } from 'lucide-react';
import type { WishlistCollection } from '@/data/wishlistMockData';
import { Button } from '@/components/ui/button';

interface CollectionCardProps {
  collection: WishlistCollection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  // We'll create a 3-image collage. If there are fewer than 3 images, we duplicate for UI purposes.
  const img1 = collection.images[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400';
  const img2 = collection.images[1] || img1;
  const img3 = collection.images[2] || img2;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group flex flex-col gap-3 cursor-pointer"
    >
      {/* Image Collage Container */}
      <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-secondary">
        <div className="absolute inset-0 grid grid-cols-2 gap-1 p-1">
          <div className="h-full w-full rounded-2xl overflow-hidden">
            <img src={img1} alt={`${collection.title} cover 1`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
          <div className="grid grid-rows-2 gap-1 h-full w-full">
            <div className="h-full w-full rounded-2xl overflow-hidden">
              <img src={img2} alt={`${collection.title} cover 2`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="h-full w-full rounded-2xl overflow-hidden relative">
              <img src={img3} alt={`${collection.title} cover 3`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px]">
                <span className="text-white font-bold text-lg">+{collection.itemCount}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Info Section */}
      <div className="flex items-start justify-between px-1">
        <div>
          <h3 className="font-display font-bold text-lg leading-tight flex items-center gap-2">
            <span>{collection.title}</span>
            <span>{collection.emoji}</span>
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">Updated {collection.lastUpdated}</p>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground hover:bg-secondary">
          <MoreHorizontal className="size-4" />
        </Button>
      </div>
    </motion.div>
  );
}
