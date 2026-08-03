import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CustomizationGroup, Option } from '@/data/foodDetailsMockData';
import * as React from 'react';

interface CustomizationProps {
  groups: CustomizationGroup[];
}

/**
 * Customization — Selection groups with beautiful option cards.
 */
export function Customization({ groups }: CustomizationProps) {
  // State holds selected option IDs per group ID.
  const [selections, setSelections] = React.useState<Record<string, string[]>>({});

  const handleSelect = (groupId: string, optionId: string, maxSelections: number = 0) => {
    setSelections(prev => {
      const groupSelections = prev[groupId] || [];
      const isSelected = groupSelections.includes(optionId);

      if (maxSelections === 1) {
        return { ...prev, [groupId]: [optionId] };
      }

      if (isSelected) {
        return { ...prev, [groupId]: groupSelections.filter(id => id !== optionId) };
      }

      if (maxSelections && groupSelections.length >= maxSelections) {
        return prev;
      }

      return { ...prev, [groupId]: [...groupSelections, optionId] };
    });
  };

  return (
    <div className="flex flex-col gap-8 px-6 py-4">
      {groups.map(group => (
        <div key={group.id} className="flex flex-col gap-4">
          <div className="flex items-end justify-between">
            <div className="flex flex-col">
              <h3 className="font-display text-lg font-bold text-foreground">{group.name}</h3>
              <p className="text-xs text-muted-foreground">
                {group.required ? 'Required' : 'Optional'} 
                {group.maxSelections ? ` • Choose up to ${group.maxSelections}` : ' • Choose as many as you like'}
              </p>
            </div>
            {group.required && (
              <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                Required
              </span>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {group.options.map(option => {
              const isSelected = (selections[group.id] || []).includes(option.id);
              return (
                <OptionCard 
                  key={option.id}
                  option={option}
                  isSelected={isSelected}
                  onClick={() => handleSelect(group.id, option.id, group.maxSelections)}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function OptionCard({ option, isSelected, onClick }: { option: Option, isSelected: boolean, onClick: () => void }) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "relative flex w-full items-center justify-between rounded-2xl border p-4 transition-all overflow-hidden text-left",
        isSelected 
          ? "border-primary bg-primary/5 shadow-sm" 
          : "border-border bg-card hover:border-primary/50"
      )}
    >
      <div className="flex items-center gap-3">
        <div className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
          isSelected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30"
        )}>
          <AnimatePresence>
            {isSelected && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                <Check className="size-3" strokeWidth={3} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="flex flex-col">
          <span className="font-medium text-foreground">{option.name}</span>
          {option.isPopular && (
            <span className="text-[10px] font-bold text-highlight uppercase tracking-wider">Popular</span>
          )}
        </div>
      </div>
      {option.price !== undefined && option.price > 0 && (
        <span className="text-sm font-medium text-muted-foreground">+${option.price.toFixed(2)}</span>
      )}
      
      {/* Selection Glow */}
      <AnimatePresence>
        {isSelected && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-primary/5 pointer-events-none"
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}
