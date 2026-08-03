import { motion } from 'framer-motion';
import { Tag } from 'lucide-react';
import type { NotificationItem } from '@/data/notificationsMockData';

interface OfferCardProps {
  notification: NotificationItem;
  onDismiss: (id: string) => void;
}

export function OfferCard({ notification}: OfferCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="relative w-full rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all mb-4 group"
    >
      {notification.image ? (
        <div className="aspect-[21/9] w-full relative">
          <img src={notification.image} alt={notification.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        </div>
      ) : (
        <div className="aspect-[21/9] w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        </div>
      )}

      <div className="absolute inset-0 p-5 flex flex-col justify-end">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-6 w-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
            <Tag className="size-3 text-white" />
          </div>
          <span className="text-xs font-bold text-white uppercase tracking-wider">Special Offer</span>
        </div>
        
        <h3 className="font-display font-bold text-2xl text-white leading-tight mb-1">{notification.title}</h3>
        <p className="text-white/80 text-sm font-medium line-clamp-1">{notification.description}</p>
      </div>
    </motion.div>
  );
}
