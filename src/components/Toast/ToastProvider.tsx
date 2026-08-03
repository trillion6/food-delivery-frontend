import * as React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Toast } from './Toast';
import type { ToastProps } from './Toast';

type ToastInput = Omit<ToastProps, 'id' | 'onClose'>;

interface ToastContextType {
  toast: (props: ToastInput) => void;
}

export const ToastContext = React.createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = React.useCallback((props: ToastInput) => {
    const id = Math.random().toString(36).substr(2, 9);
    
    setToasts((prev) => {
      // Limit to max 3 toasts to prevent crowding
      const newToasts = [...prev, { ...props, id, onClose: () => removeToast(id) }];
      if (newToasts.length > 3) {
        newToasts.shift();
      }
      return newToasts;
    });

    setTimeout(() => {
      removeToast(id);
    }, props.duration || 3000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[200] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => (
            <Toast key={t.id} {...t} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
