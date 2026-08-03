import { motion } from 'framer-motion';
import { Home, Briefcase, MapPin, Pencil } from 'lucide-react';
import { MOCK_SAVED_ADDRESSES } from '@/data/profileMockData';
import { Button } from '@/components/ui/button';
import * as React from 'react';

const ICONS: Record<string, React.ElementType> = {
  home: Home,
  work: Briefcase,
  default: MapPin,
};

export function SavedAddresses() {
  return (
    <div className="px-4 py-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-xl">Saved Addresses</h3>
        <Button variant="link" className="text-primary p-0 h-auto font-bold">Add New</Button>
      </div>

      <div className="flex flex-col gap-3">
        {MOCK_SAVED_ADDRESSES.map((addr, i) => {
          const Icon = ICONS[addr.type] || ICONS.default;

          return (
            <motion.div
              key={addr.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex items-start gap-4 rounded-2xl bg-card border border-border/50 p-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <Icon className="size-5" />
              </div>
              
              <div className="flex flex-1 flex-col justify-center">
                <h4 className="font-bold text-sm">{addr.label}</h4>
                <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2 leading-snug">
                  {addr.address}
                </p>
              </div>

              <Button variant="ghost" size="icon" className="shrink-0 rounded-full h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-secondary">
                <Pencil className="size-4" />
              </Button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
