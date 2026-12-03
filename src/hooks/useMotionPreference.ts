import { useEffect, useState } from 'react';

/**
 * Deterministic prefers-reduced-motion hook with Safari 13/14 addListener fallback.
 * Never returns null on client so initial renders never get stuck in a hidden state.
 */
export function useMotionPreference(): boolean {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return false;
      }
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return;
      }
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReduced(mediaQuery.matches);

      const handleChange = (e: MediaQueryListEvent) => {
        setPrefersReduced(e.matches);
      };

      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
      }

      if (typeof mediaQuery.addListener === 'function') {
        mediaQuery.addListener(handleChange);
        return () => mediaQuery.removeListener(handleChange);
      }
    } catch {
      // Fail safe: keep current motion preference without crashing
    }
  }, []);

  return prefersReduced;
}
