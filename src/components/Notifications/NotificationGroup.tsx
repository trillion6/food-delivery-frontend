import { motion } from 'framer-motion';
import * as React from 'react';

interface NotificationGroupProps {
  title: string;
  children: React.ReactNode;
}

export function NotificationGroup({ title, children }: NotificationGroupProps) {
  return (
    <div className="mb-8">
      <motion.h3 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display font-bold text-lg px-4 mb-3"
      >
        {title}
      </motion.h3>
      <div className="px-4 flex flex-col">
        {children}
      </div>
    </div>
  );
}
