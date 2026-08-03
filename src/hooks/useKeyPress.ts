import { useEffect } from 'react';

export function useKeyPress(
  targetKey: string,
  callback: (e: KeyboardEvent) => void,
  modifier?: 'ctrlKey' | 'metaKey' | 'shiftKey' | 'altKey'
) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isTargetKey = event.key.toLowerCase() === targetKey.toLowerCase();
      const hasModifier = modifier ? event[modifier] : true;

      if (isTargetKey && hasModifier) {
        event.preventDefault();
        callback(event);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [targetKey, callback, modifier]);
}
