import { motion, useReducedMotion } from 'motion/react';
import type { PortfolioContent } from '../data/content';
import { ScrollWordReveal } from './ScrollWordReveal';

interface EducationProps {
  content: PortfolioContent['education'];
}

export function Education({ content }: EducationProps) {
  const prefersReducedMotion = useReducedMotion();
  const timelineItems = [...content.items].reverse();

  return (
    <section
      id="pendidikan"
      className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#FFFFFF] dark:bg-[#111115] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Section Number */}
          <div className="lg:col-span-3">
            <div className="font-serif text-5xl sm:text-6xl leading-none text-[#09090B] dark:text-[#FAFAFA] tabular-nums">
              {content.number}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
              <span className="w-4 h-[1.5px] bg-[#E11D48] dark:bg-[#FB7185]" aria-hidden="true" />
              <span>{content.kicker}</span>
            </div>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-9">
            <ScrollWordReveal
              text={content.title}
              as="h2"
              accentWord={content.accentWord}
              className="font-serif font-medium text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.12] tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA]"
            />

            <div className="mt-10 relative pl-5 sm:pl-8 border-l border-[#E4E4E7] dark:border-[#27272A] space-y-5 sm:space-y-6">
              {timelineItems.map((edu, idx) => {
                const isLatest = idx === timelineItems.length - 1;
                return (
                  <motion.div
                    key={edu.institution}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    className="relative bg-[#FAFAFA] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#09090B]/20 dark:hover:border-[#3F3F46] rounded-2xl p-5 sm:p-6 hover:shadow-[0_8px_24px_rgba(9,9,11,0.05)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.45)] transition-colors duration-200"
                  >
                    <span
                      className={`absolute -left-[25px] sm:-left-[37px] top-7 w-2.5 h-2.5 rounded-full border-2 border-[#FFFFFF] dark:border-[#111115] ${
                        isLatest
                          ? 'bg-[#E11D48] dark:bg-[#FB7185]'
                          : 'bg-[#09090B] dark:bg-[#FAFAFA]'
                      }`}
                      aria-hidden="true"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-2">
                      <h3 className="font-serif font-medium text-xl sm:text-[24px] leading-tight tracking-[-0.01em] text-[#09090B] dark:text-[#FAFAFA]">
                        {edu.institution}
                      </h3>
                      <span className="text-xs sm:text-sm font-medium text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums sm:whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-base leading-[1.6] text-[#52525B] dark:text-[#D4D4D8]">
                      {edu.program}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
