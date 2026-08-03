import * as React from 'react';
import { useToast } from '@/components/Toast/ToastProvider';

export function ThemePlayground() {
  const { toast } = useToast();
  const [theme, setTheme] = React.useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    // In a real app, this would update a global context or root class
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
    toast({
      title: 'Theme Updated',
      description: `Switched to ${newTheme} mode.`,
      type: 'success'
    });
  };

  const fireToast = (type: 'success' | 'error' | 'info' | 'warning') => {
    toast({
      title: `This is a ${type} toast`,
      description: 'Used for premium user feedback.',
      type
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between bg-card border border-border p-6 rounded-[32px]">
        <div>
          <h2 className="font-sora font-semibold text-xl">Theme Toggle</h2>
          <p className="text-muted-foreground text-sm">Switch between light and dark modes</p>
        </div>
        <button 
          onClick={toggleTheme}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium"
        >
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>

      <div className="bg-card border border-border p-8 rounded-[32px]">
        <h2 className="font-sora font-semibold text-xl mb-6">Toast Notification System</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button onClick={() => fireToast('success')} className="p-4 bg-green-500/10 text-green-600 rounded-2xl font-medium hover:bg-green-500/20 transition-colors">Success Toast</button>
          <button onClick={() => fireToast('error')} className="p-4 bg-red-500/10 text-red-600 rounded-2xl font-medium hover:bg-red-500/20 transition-colors">Error Toast</button>
          <button onClick={() => fireToast('info')} className="p-4 bg-blue-500/10 text-blue-600 rounded-2xl font-medium hover:bg-blue-500/20 transition-colors">Info Toast</button>
          <button onClick={() => fireToast('warning')} className="p-4 bg-orange-500/10 text-orange-600 rounded-2xl font-medium hover:bg-orange-500/20 transition-colors">Warning Toast</button>
        </div>
      </div>

      <div className="bg-card border border-border p-8 rounded-[32px]">
        <h2 className="font-sora font-semibold text-xl mb-6">Semantic Colors</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="space-y-2">
            <div className="h-24 rounded-2xl bg-background border border-border" />
            <p className="text-xs text-center font-mono">Background</p>
          </div>
          <div className="space-y-2">
            <div className="h-24 rounded-2xl bg-card border border-border shadow-sm" />
            <p className="text-xs text-center font-mono">Card</p>
          </div>
          <div className="space-y-2">
            <div className="h-24 rounded-2xl bg-secondary" />
            <p className="text-xs text-center font-mono">Secondary</p>
          </div>
          <div className="space-y-2">
            <div className="h-24 rounded-2xl bg-primary" />
            <p className="text-xs text-center font-mono">Primary</p>
          </div>
          <div className="space-y-2">
            <div className="h-24 rounded-2xl bg-muted" />
            <p className="text-xs text-center font-mono">Muted</p>
          </div>
        </div>
      </div>
    </div>
  );
}
