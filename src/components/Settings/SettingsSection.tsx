import * as React from 'react';
import { motion } from 'framer-motion';

interface SettingsSectionProps {
  title: string;
  children: React.ReactNode;
}

export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="mb-8"
    >
      <h2 className="px-4 mb-2 text-sm font-bold text-muted-foreground uppercase tracking-wider">
        {title}
      </h2>
      <div className="mx-4 overflow-hidden rounded-2xl bg-card border border-border/50 shadow-sm backdrop-blur-md">
        <div className="divide-y divide-border/50">
          {children}
        </div>
      </div>
    </motion.section>
  );
}
