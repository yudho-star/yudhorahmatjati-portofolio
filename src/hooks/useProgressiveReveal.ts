import { useEffect, useRef, useState, type RefObject } from 'react';

interface ProgressiveRevealOptions {
  threshold?: number;
  fallbackMs?: number;
  resetKey?: string | number;
}

/**
 * Progressive-enhancement scroll reveal hook:
 * - Immediately reveals if IntersectionObserver is unavailable or throws.
 * - Immediately reveals if element is already within/above the viewport on mount.
 * - Guarantees visibility via a mandatory fallback timeout (default 1500ms) so no element ever stays stuck hidden.
 */
export function useProgressiveReveal<T extends HTMLElement = HTMLDivElement>(
  options: ProgressiveRevealOptions = {}
): { ref: RefObject<T | null>; isRevealed: boolean } {
  const { threshold = 0.12, fallbackMs = 1500, resetKey } = options;
  const ref = useRef<T | null>(null);
  const [isRevealed, setIsRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') {
      setIsRevealed(true);
      return;
    }

    // Immediate fallback if IntersectionObserver is not supported
    if (typeof IntersectionObserver === 'undefined') {
      setIsRevealed(true);
      return;
    }

    // Immediate reveal if already inside or above the viewport
    try {
      const rect = node.getBoundingClientRect();
      const viewportH = window.innerHeight || document.documentElement.clientHeight || 800;
      if (rect.top <= viewportH * 0.96) {
        setIsRevealed(true);
        return;
      }
    } catch {
      setIsRevealed(true);
      return;
    }

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setIsRevealed(true);
    };

    // Mandatory fallback timeout: never leave content hidden if observer/animation stalls
    const fallbackTimer = window.setTimeout(reveal, fallbackMs);

    let observer: IntersectionObserver | null = null;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.intersectionRatio > 0) {
              reveal();
              observer?.disconnect();
              break;
            }
          }
        },
        { threshold, rootMargin: '0px 0px -24px 0px' }
      );
      observer.observe(node);
    } catch {
      reveal();
    }

    return () => {
      window.clearTimeout(fallbackTimer);
      try {
        observer?.disconnect();
      } catch {
        // Ignore disconnect errors
      }
    };
  }, [threshold, fallbackMs, resetKey]);

  return { ref, isRevealed };
}
