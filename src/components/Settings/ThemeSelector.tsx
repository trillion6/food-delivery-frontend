import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeSelectorProps {
  currentTheme: Theme;
  onSelect: (theme: Theme) => void;
}

export function ThemeSelector({ currentTheme, onSelect }: ThemeSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-3 p-4">
      {/* Light Theme Option */}
      <button 
        onClick={() => onSelect('light')}
        className="flex flex-col items-center gap-2 group outline-none"
      >
        <div className={`relative w-full aspect-[2/3] rounded-xl overflow-hidden border-2 transition-all ${currentTheme === 'light' ? 'border-primary shadow-md shadow-primary/20' : 'border-border/50 group-hover:border-primary/50'}`}>
          {/* Mock Light UI */}
          <div className="absolute inset-0 bg-slate-50 flex flex-col p-2">
            <div className="h-3 w-1/2 bg-slate-200 rounded-full mb-3" />
            <div className="h-8 w-full bg-white rounded-md mb-2 shadow-sm" />
            <div className="h-8 w-full bg-white rounded-md shadow-sm" />
          </div>
          {currentTheme === 'light' && (
            <motion.div layoutId="themeCheck" className="absolute bottom-2 right-2 h-5 w-5 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-sm">
              <Check className="size-3" />
            </motion.div>
          )}
        </div>
        <span className={`text-xs font-bold transition-colors ${currentTheme === 'light' ? 'text-primary' : 'text-muted-foreground'}`}>Light</span>
      </button>

      {/* Dark Theme Option */}
      <button 
        onClick={() => onSelect('dark')}
        className="flex flex-col items-center gap-2 group outline-none"
      >
        <div className={`relative w-full aspect-[2/3] rounded-xl overflow-hidden border-2 transition-all ${currentTheme === 'dark' ? 'border-primary shadow-md shadow-primary/20' : 'border-border/50 group-hover:border-primary/50'}`}>
          {/* Mock Dark UI */}
          <div className="absolute inset-0 bg-slate-900 flex flex-col p-2">
            <div className="h-3 w-1/2 bg-slate-800 rounded-full mb-3" />
            <div className="h-8 w-full bg-slate-800 rounded-md mb-2 shadow-sm" />
            <div className="h-8 w-full bg-slate-800 rounded-md shadow-sm" />
          </div>
          {currentTheme === 'dark' && (
            <motion.div layoutId="themeCheck" className="absolute bottom-2 right-2 h-5 w-5 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-sm">
              <Check className="size-3" />
            </motion.div>
          )}
        </div>
        <span className={`text-xs font-bold transition-colors ${currentTheme === 'dark' ? 'text-primary' : 'text-muted-foreground'}`}>Dark</span>
      </button>

      {/* System Theme Option */}
      <button 
        onClick={() => onSelect('system')}
        className="flex flex-col items-center gap-2 group outline-none"
      >
        <div className={`relative w-full aspect-[2/3] rounded-xl overflow-hidden border-2 transition-all ${currentTheme === 'system' ? 'border-primary shadow-md shadow-primary/20' : 'border-border/50 group-hover:border-primary/50'}`}>
          {/* Mock System UI (Split) */}
          <div className="absolute inset-0 flex">
            <div className="flex-1 bg-slate-50 flex flex-col p-2 overflow-hidden">
              <div className="h-3 w-[200%] bg-slate-200 rounded-full mb-3" />
              <div className="h-8 w-[200%] bg-white rounded-md mb-2 shadow-sm" />
            </div>
            <div className="flex-1 bg-slate-900 flex flex-col p-2 overflow-hidden items-end">
               <div className="h-3 w-[200%] bg-slate-800 rounded-full mb-3 translate-x-1/2" />
               <div className="h-8 w-[200%] bg-slate-800 rounded-md mb-2 shadow-sm translate-x-1/2" />
            </div>
          </div>
          {currentTheme === 'system' && (
            <motion.div layoutId="themeCheck" className="absolute bottom-2 right-2 h-5 w-5 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-sm">
              <Check className="size-3" />
            </motion.div>
          )}
        </div>
        <span className={`text-xs font-bold transition-colors ${currentTheme === 'system' ? 'text-primary' : 'text-muted-foreground'}`}>System</span>
      </button>
    </div>
  );
}
