import { motion } from 'motion/react';
import type { PortfolioContent } from '../data/content';
import { useMotionPreference } from '../hooks/useMotionPreference';
import { useProgressiveReveal } from '../hooks/useProgressiveReveal';
import { ScrollWordReveal } from './ScrollWordReveal';

interface AboutProps {
  content: PortfolioContent['about'];
}

export function About({ content }: AboutProps) {
  const prefersReducedMotion = useMotionPreference();
  const { ref, isRevealed } = useProgressiveReveal<HTMLDivElement>({
    threshold: 0.15,
    fallbackMs: 1500,
  });

  return (
    <section
      id="tentang"
      className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#FFFFFF] dark:bg-[#111115] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Section Number Column */}
          <div className="lg:col-span-3">
            <div className="font-serif text-5xl sm:text-6xl leading-none text-[#09090B] dark:text-[#FAFAFA] tabular-nums">
              {content.number}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
              <span className="w-4 h-[1.5px] bg-[#E11D48] dark:bg-[#FB7185]" aria-hidden="true" />
              <span>{content.kicker}</span>
            </div>
          </div>

          {/* Narrative & Clean Typographic Traits */}
          <div ref={ref} className="lg:col-span-9">
            <ScrollWordReveal
              text={content.title}
              as="h2"
              accentWord={content.accentWord}
              className="font-serif font-medium text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.12] tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA]"
            />

            <motion.p
              initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 14 }}
              animate={
                isRevealed
                  ? { opacity: 1, y: 0 }
                  : prefersReducedMotion
                    ? { opacity: 0.72 }
                    : { opacity: 0.85, y: 14 }
              }
              transition={{ duration: prefersReducedMotion ? 0.3 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-[17px] leading-[1.68] text-[#52525B] dark:text-[#D4D4D8] max-w-[65ch]"
            >
              {content.paragraph}
            </motion.p>

            {/* Unboxed Editorial Character Strip */}
            <div className="mt-10 pt-7 border-t border-[#E4E4E7] dark:border-[#27272A]">
              <div className="text-xs font-medium uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA] mb-4">
                {content.keywordsLabel}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {content.keywords.map((keyword, idx) => (
                  <motion.div
                    key={keyword}
                    initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 12 }}
                    animate={
                      isRevealed
                        ? { opacity: 1, y: 0 }
                        : prefersReducedMotion
                          ? { opacity: 0.72 }
                          : { opacity: 0.85, y: 12 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0.3 : 0.4,
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-baseline gap-3"
                  >
                    <span className="font-serif italic text-base text-[#E11D48] dark:text-[#FB7185] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-base font-medium text-[#09090B] dark:text-[#FAFAFA]">
                      {keyword}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
