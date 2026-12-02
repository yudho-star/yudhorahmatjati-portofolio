import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wordElements = container.querySelectorAll<HTMLElement>('[data-word-inner]');

    if (prefersReducedMotion) {
      gsap.set(wordElements, { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordElements,
        {
          yPercent: 100,
        },
        {
          yPercent: 0,
          duration: 0.72,
          stagger,
          delay,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: triggerOnScroll
            ? {
                trigger: container,
                start: 'top 85%',
                once: true,
              }
            : undefined,
        }
      );
    }, container);

    return () => ctx.revert();
  }, [text, triggerOnScroll, stagger, delay]);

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
              className={`inline-block will-change-transform ${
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
