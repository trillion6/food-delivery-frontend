import * as React from 'react';
import { motion } from 'framer-motion';

interface SettingsToggleProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  isOn: boolean;
  onToggle: (state: boolean) => void;
}

export function SettingsToggle({ icon, title, subtitle, isOn, onToggle }: SettingsToggleProps) {
  return (
    <div className="flex items-center justify-between p-4">
      <div className="flex items-center gap-4 flex-1 min-w-0 pr-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm leading-tight truncate">{title}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground truncate mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
      
      <button
        onClick={() => onToggle(!isOn)}
        className={`relative flex h-7 w-12 items-center rounded-full p-1 transition-colors duration-300 focus:outline-none shrink-0 ${
          isOn ? 'bg-primary' : 'bg-secondary-foreground/20'
        }`}
      >
        <motion.div
          className="h-5 w-5 rounded-full bg-white shadow-sm"
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          animate={{ x: isOn ? 20 : 0 }}
        />
      </button>
    </div>
  );
}
