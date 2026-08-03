import * as React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastProps {
  id: string;
  title: string;
  description?: string;
  type?: ToastType;
  duration?: number;
  onClose: () => void;
}

export function Toast({
  title,
  description,
  type = 'info',
  duration = 5000,
  onClose,
}: ToastProps) {
  React.useEffect(() => {
    if (duration === Infinity) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle2 className="size-5 text-green-500" />,
    error: <AlertCircle className="size-5 text-red-500" />,
    info: <Info className="size-5 text-blue-500" />,
    warning: <AlertTriangle className="size-5 text-orange-500" />,
  };

  const backgrounds = {
    success: 'bg-card border-green-500/20',
    error: 'bg-card border-red-500/20',
    info: 'bg-card border-blue-500/20',
    warning: 'bg-card border-orange-500/20',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      className={`pointer-events-auto flex w-full md:w-[350px] items-start gap-3 rounded-2xl border p-4 shadow-xl backdrop-blur-md ${backgrounds[type]}`}
    >
      <div className="shrink-0 mt-0.5">{icons[type]}</div>
      <div className="flex-1 space-y-1">
        <h3 className="font-semibold text-sm leading-none tracking-tight">{title}</h3>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      <button
        onClick={onClose}
        className="shrink-0 rounded-md p-1 opacity-50 hover:opacity-100 transition-opacity"
      >
        <X className="size-4" />
      </button>
    </motion.div>
  );
}
