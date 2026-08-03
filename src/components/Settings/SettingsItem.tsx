import * as React from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface SettingsItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  value?: string | React.ReactNode;
  onClick?: () => void;
  destructive?: boolean;
}

export function SettingsItem({ icon, title, subtitle, value, onClick, destructive }: SettingsItemProps) {
  return (
    <motion.div 
      whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
      whileTap={{ backgroundColor: "rgba(0,0,0,0.05)" }}
      onClick={onClick}
      className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${destructive ? 'text-red-500 hover:bg-red-500/5' : ''}`}
    >
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${destructive ? 'bg-red-500/10 text-red-500' : 'bg-secondary text-primary'}`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0 pr-4">
          <p className="font-bold text-sm leading-tight truncate">{title}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground truncate mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-3 shrink-0">
        {value && (
          <span className="text-sm font-medium text-muted-foreground">{value}</span>
        )}
        <ChevronRight className="size-4 text-muted-foreground/50" />
      </div>
    </motion.div>
  );
}
