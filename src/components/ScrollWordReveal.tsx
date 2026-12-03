import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionPreference } from '../hooks/useMotionPreference';

try {
  gsap.registerPlugin(ScrollTrigger);
} catch {
  // Ignore plugin registration failures on restricted browsers
}

interface ScrollWordRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  triggerOnScroll?: boolean;
  stagger?: number;
  delay?: number;
  accentWord?: string;
}

export function ScrollWordReveal({
  text,
  as: Tag = 'h2',
  className = '',
  triggerOnScroll = true,
  stagger = 0.06,
  delay = 0,
  accentWord,
}: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const prefersReducedMotion = useMotionPreference();
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const wordElements = container.querySelectorAll<HTMLElement>('[data-word-inner]');
    if (!wordElements.length) return;

    const ensureVisible = () => {
      try {
        wordElements.forEach((el) => {
          el.style.transform = '';
          el.style.opacity = '1';
          el.style.willChange = 'auto';
        });
      } catch {
        // Ignore DOM errors
      }
    };

    // Fallback if IntersectionObserver is unsupported when triggerOnScroll is needed
    if (triggerOnScroll && typeof IntersectionObserver === 'undefined') {
      ensureVisible();
      return;
    }

    // Mandatory 1500ms fallback: never allow headings to stay clipped/hidden
    const fallbackTimer = window.setTimeout(ensureVisible, 1500);

    let ctx: gsap.Context | null = null;
    try {
      if (prefersReducedMotion) {
        ctx = gsap.context(() => {
          gsap.fromTo(
            wordElements,
            { opacity: 0.65, yPercent: 0 },
            {
              opacity: 1,
              yPercent: 0,
              duration: 0.32,
              ease: 'power2.out',
              clearProps: 'opacity,transform',
            }
          );
        }, container);
      } else {
        ctx = gsap.context(() => {
          gsap.fromTo(
            wordElements,
            {
              yPercent: 100,
            },
            {
              yPercent: 0,
              duration: 0.56,
              stagger: stagger * 0.85,
              delay,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: triggerOnScroll
                ? {
                    trigger: container,
                    start: 'top 90%',
                    once: true,
                  }
                : undefined,
            }
          );
        }, container);
      }
    } catch {
      ensureVisible();
    }

    return () => {
      window.clearTimeout(fallbackTimer);
      try {
        ctx?.revert();
      } catch {
        ensureVisible();
      }
    };
  }, [text, triggerOnScroll, stagger, delay, prefersReducedMotion]);

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLHeadingElement & HTMLParagraphElement>}
      className={`[text-wrap:balance] ${className}`}
      aria-label={text}
    >
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[.,!?;:]/g, '');
        const isAccent =
          Boolean(accentWord) && cleanWord.toLowerCase() === accentWord?.toLowerCase();

        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em] mr-[0.24em] last:mr-0"
            aria-hidden="true"
          >
            <span
              data-word-inner
              className={`inline-block ${
                isAccent ? 'font-serif italic font-normal text-[#E11D48] dark:text-[#FB7185]' : ''
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
