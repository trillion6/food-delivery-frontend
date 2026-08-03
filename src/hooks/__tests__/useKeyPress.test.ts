import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useKeyPress } from '../useKeyPress';

describe('useKeyPress Hook', () => {
  it('calls the callback when the target key is pressed', () => {
    const callback = vi.fn();
    renderHook(() => useKeyPress('Escape', callback));

    // Simulate Escape key press
    const event = new KeyboardEvent('keydown', { key: 'Escape' });
    window.dispatchEvent(event);

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('does not call the callback for different keys', () => {
    const callback = vi.fn();
    renderHook(() => useKeyPress('Escape', callback));

    // Simulate Enter key press
    const event = new KeyboardEvent('keydown', { key: 'Enter' });
    window.dispatchEvent(event);

    expect(callback).not.toHaveBeenCalled();
  });

  it('respects modifier keys (e.g., metaKey/cmd)', () => {
    const callback = vi.fn();
    // Listening for Cmd+K
    renderHook(() => useKeyPress('k', callback, 'metaKey'));

    // Just 'k' (no meta)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: false }));
    expect(callback).not.toHaveBeenCalled();

    // Cmd + K
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }));
    expect(callback).toHaveBeenCalledTimes(1);
  });
});
