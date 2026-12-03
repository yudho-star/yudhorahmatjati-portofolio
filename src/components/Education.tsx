import { motion } from 'motion/react';
import type { PortfolioContent } from '../data/content';
import { useMotionPreference } from '../hooks/useMotionPreference';
import { useProgressiveReveal } from '../hooks/useProgressiveReveal';
import { ScrollWordReveal } from './ScrollWordReveal';

interface EducationProps {
  content: PortfolioContent['education'];
}

export function Education({ content }: EducationProps) {
  const prefersReducedMotion = useMotionPreference();
  const { ref, isRevealed } = useProgressiveReveal<HTMLDivElement>({
    threshold: 0.1,
    fallbackMs: 1500,
  });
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

            <div ref={ref} className="mt-10 relative pl-5 sm:pl-8 border-l border-[#E4E4E7] dark:border-[#27272A] space-y-5 sm:space-y-6">
              {timelineItems.map((edu, idx) => {
                const isLatest = idx === timelineItems.length - 1;
                return (
                  <motion.div
                    key={edu.institution}
                    initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 16 }}
                    animate={
                      isRevealed
                        ? { opacity: 1, y: 0 }
                        : prefersReducedMotion
                          ? { opacity: 0.72 }
                          : { opacity: 0.85, y: 16 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0.3 : 0.42,
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    className={`group relative overflow-hidden rounded-2xl p-4 sm:p-6 border transition-colors duration-200 ${
                      isLatest
                        ? 'bg-[#FAFAFA] dark:bg-[#18181D] border-[#E11D48]/25 dark:border-[#FB7185]/30 hover:border-[#E11D48]/45 dark:hover:border-[#FB7185]/50 shadow-[0_4px_18px_rgba(225,29,72,0.04)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.4)] hover:shadow-[0_12px_28px_rgba(225,29,72,0.08)] dark:hover:shadow-[0_14px_32px_rgba(0,0,0,0.52)]'
                        : 'bg-[#FAFAFA] dark:bg-[#18181D] border-[#E4E4E7] dark:border-[#27272A] hover:border-[#09090B]/20 dark:hover:border-[#3F3F46] hover:shadow-[0_8px_24px_rgba(9,9,11,0.05)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.45)]'
                    }`}
                  >
                    {/* Subtle Top Accent Hairline on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-[#E11D48] dark:bg-[#FB7185] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                    />

                    {/* Timeline Node */}
                    <span
                      className={`absolute -left-[25px] sm:-left-[37px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-[#FFFFFF] dark:border-[#111115] ${
                        isLatest
                          ? 'bg-[#E11D48] dark:bg-[#FB7185] ring-4 ring-[#E11D48]/15 dark:ring-[#FB7185]/20'
                          : 'bg-[#09090B] dark:bg-[#FAFAFA]'
                      }`}
                      aria-hidden="true"
                    />

                    <div className="flex items-start sm:items-center gap-3.5 sm:gap-5">
                      {/* Clean Transparent School Crest on Minimal Architectural Pedestal */}
                      <div
                        className={`relative shrink-0 w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-xl flex items-center justify-center p-1.5 sm:p-2 border transition-[transform,border-color,background-color] duration-300 ease-out ${
                          isLatest
                            ? 'bg-[#FFFFFF]/90 dark:bg-[#1F1F26]/90 border-[#E11D48]/20 dark:border-[#FB7185]/25'
                            : 'bg-[#FFFFFF]/80 dark:bg-[#1F1F26]/80 border-[#E4E4E7]/85 dark:border-[#2E2E36]'
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                            isLatest
                              ? 'bg-[radial-gradient(circle,rgba(225,29,72,0.12)_0%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(251,113,133,0.14)_0%,transparent_72%)]'
                              : 'bg-[radial-gradient(circle,rgba(9,9,11,0.05)_0%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,transparent_72%)]'
                          }`}
                        />
                        <img
                          src={edu.logo}
                          alt={edu.logoAlt}
                          width={280}
                          height={280}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="relative z-10 w-full h-full object-contain select-none drop-shadow-[0_3px_8px_rgba(9,9,11,0.12)] dark:drop-shadow-[0_4px_12px_rgba(0,0,0,0.48)] transition-transform duration-300 ease-out group-hover:scale-105"
                        />
                      </div>

                      {/* Institution Details */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-3">
                          <h3 className="font-serif font-medium text-lg sm:text-[23px] leading-tight tracking-[-0.01em] text-[#09090B] dark:text-[#FAFAFA]">
                            {edu.institution}
                          </h3>
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium tabular-nums sm:whitespace-nowrap shrink-0 ${
                              isLatest
                                ? 'text-[#E11D48] dark:text-[#FB7185]'
                                : 'text-[#5B5B63] dark:text-[#A1A1AA]'
                            }`}
                          >
                            {isLatest && (
                              <span
                                aria-hidden="true"
                                className="relative flex h-1.5 w-1.5 shrink-0"
                              >
                                {!prefersReducedMotion && (
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E11D48]/60 dark:bg-[#FB7185]/60" />
                                )}
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#E11D48] dark:bg-[#FB7185]" />
                              </span>
                            )}
                            <span>{edu.period}</span>
                          </span>
                        </div>
                        <p className="mt-1 sm:mt-1.5 text-[14.5px] sm:text-base leading-[1.6] text-[#52525B] dark:text-[#D4D4D8]">
                          {edu.program}
                        </p>
                      </div>
                    </div>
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
