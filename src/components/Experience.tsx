import { motion } from 'motion/react';
import { ArrowUpRight, Briefcase, Eye } from 'lucide-react';
import type { AchievementItem, PortfolioContent } from '../data/content';
import { useMotionPreference } from '../hooks/useMotionPreference';
import { useProgressiveReveal } from '../hooks/useProgressiveReveal';
import { ScrollWordReveal } from './ScrollWordReveal';

interface ExperienceProps {
  content: PortfolioContent['experience'];
  onSelectAchievement: (achievement: AchievementItem) => void;
}

export function Experience({ content, onSelectAchievement }: ExperienceProps) {
  const prefersReducedMotion = useMotionPreference();
  const pklReveal = useProgressiveReveal<HTMLDivElement>({ threshold: 0.12, fallbackMs: 1500 });
  const achReveal = useProgressiveReveal<HTMLDivElement>({ threshold: 0.12, fallbackMs: 1500 });

  return (
    <section
      id="pengalaman"
      className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#09090B] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Section Number */}
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <div className="font-serif text-5xl sm:text-6xl leading-none text-[#09090B] dark:text-[#FAFAFA] tabular-nums">
              {content.number}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
              <span className="w-4 h-[1.5px] bg-[#E11D48] dark:bg-[#FB7185]" aria-hidden="true" />
              <span>{content.kicker}</span>
            </div>
          </div>

          <div className="lg:col-span-9 space-y-14">
            <ScrollWordReveal
              text={content.title}
              as="h2"
              accentWord={content.accentWord}
              className="font-serif font-medium text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.12] tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA]"
            />

            {/* 1. PKL Editorial Timeline Card (Privacy-Safe, No Company Photos) */}
            <div>
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                  {content.pkl.sectionTitle}
                </h3>
              </div>

              <div className="relative pl-5 sm:pl-8 border-l border-[#E4E4E7] dark:border-[#27272A]">
                <span
                  className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-[#E11D48] dark:bg-[#FB7185]"
                  aria-hidden="true"
                />

                <motion.div
                  ref={pklReveal.ref}
                  initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 16 }}
                  animate={
                    pklReveal.isRevealed
                      ? { opacity: 1, y: 0 }
                      : prefersReducedMotion
                        ? { opacity: 0.72 }
                        : { opacity: 0.85, y: 16 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0.3 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#FFFFFF] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-5 sm:p-8 shadow-[0_1px_3px_rgba(9,9,11,0.03)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.28)]"
                >
                  {/* Company Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-6">
                    <div className="flex items-start gap-3.5">
                      <span
                        className="mt-0.5 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FAFAFA] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] text-[#E11D48] dark:text-[#FB7185] shrink-0"
                        aria-hidden="true"
                      >
                        <Briefcase className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="font-serif font-medium text-xl sm:text-[26px] leading-[1.18] tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA]">
                          {content.pkl.company}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm font-medium text-[#5B5B63] dark:text-[#A1A1AA]">
                          {content.pkl.branch}
                        </p>
                      </div>
                    </div>

                    <span className="self-start sm:self-auto inline-flex items-center px-3 py-1 rounded-lg bg-[#FAFAFA] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA] tabular-nums whitespace-nowrap">
                      {content.pkl.period}
                    </span>
                  </div>

                  {/* Summary + 3-Column Editorial Metadata */}
                  <div className="py-5 border-y border-[#E4E4E7] dark:border-[#27272A] space-y-5">
                    <p className="text-[15px] sm:text-base leading-[1.68] text-[#52525B] dark:text-[#D4D4D8]">
                      {content.pkl.summary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                      {content.pkl.meta.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl bg-[#FAFAFA] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] px-3.5 py-2.5"
                        >
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                            {item.label}
                          </div>
                          <div className="mt-0.5 text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                            {item.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Responsibilities & Experience — Balanced Editorial Grid */}
                  <div className="mt-6">
                    <div className="flex items-baseline justify-between mb-4">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                        {content.pkl.tasksTitle}
                      </div>
                      <span className="text-xs text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums">
                        0{content.pkl.tasks.length}
                      </span>
                    </div>

                    <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {content.pkl.tasks.map((task, idx) => {
                        const isLastOdd =
                          content.pkl.tasks.length % 2 === 1 &&
                          idx === content.pkl.tasks.length - 1;

                        return (
                          <li
                            key={task}
                            className={`rounded-xl bg-[#FAFAFA] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] px-4 py-3.5 flex items-start gap-3 text-sm sm:text-[15px] leading-[1.58] text-[#52525B] dark:text-[#D4D4D8] ${
                              isLastOdd ? 'md:col-span-2' : ''
                            }`}
                          >
                            <span className="text-xs font-semibold text-[#E11D48] dark:text-[#FB7185] tabular-nums mt-0.5 shrink-0">
                              0{idx + 1}
                            </span>
                            <span>{task}</span>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  {/* Applied Competency Focus Areas */}
                  <div className="mt-6 pt-5 border-t border-[#E4E4E7] dark:border-[#27272A]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA] mb-3">
                      {content.pkl.focusTitle}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {content.pkl.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 text-xs font-medium text-[#09090B] dark:text-[#FAFAFA] bg-[#F4F4F5] dark:bg-[#1C1C22] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* 2. Achievements Cards — Clean Typographic Cards with Modal Certificate Trigger */}
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                  {content.achievement.sectionTitle}
                </h3>
                <span className="text-xs text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums">
                  0{content.achievement.items.length}
                </span>
              </div>

              <div ref={achReveal.ref} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {content.achievement.items.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 14 }}
                    animate={
                      achReveal.isRevealed
                        ? { opacity: 1, y: 0 }
                        : prefersReducedMotion
                          ? { opacity: 0.72 }
                          : { opacity: 0.85, y: 14 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0.3 : 0.42,
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                    className="group bg-[#FFFFFF] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#09090B]/25 dark:hover:border-[#3F3F46] rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(9,9,11,0.03)] hover:shadow-[0_12px_28px_-10px_rgba(9,9,11,0.08)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.28)] dark:hover:shadow-[0_14px_32px_rgba(0,0,0,0.48)] transition-colors duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectAchievement(item)}
                      className="w-full h-full min-h-[188px] text-left p-5 sm:p-6 flex flex-col justify-between gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E11D48]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-medium text-[#5B5B63] dark:text-[#A1A1AA]">
                          <span className="inline-flex items-center gap-2 min-w-0">
                            <span className="tabular-nums font-semibold text-[#E11D48] dark:text-[#FB7185] shrink-0">
                              0{idx + 1}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.issuer}</span>
                          </span>
                          <span className="tabular-nums font-semibold text-[#09090B] dark:text-[#FAFAFA] shrink-0">
                            {item.year}
                          </span>
                        </div>

                        <h4 className="mt-3.5 font-serif font-medium text-xl sm:text-[22px] leading-[1.24] tracking-[-0.01em] text-[#09090B] dark:text-[#FAFAFA] [text-wrap:balance]">
                          {item.title}
                        </h4>
                      </div>

                      <div className="pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA] group-hover:text-[#E11D48] dark:group-hover:text-[#FB7185] transition-colors whitespace-nowrap">
                          <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{content.achievement.viewCertificateLabel}</span>
                        </span>
                        <span
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#18181D] text-[#52525B] dark:text-[#A1A1AA] group-hover:border-[#E11D48] group-hover:bg-[#E11D48] group-hover:text-[#FFFFFF] transition-colors duration-200 shrink-0"
                          aria-hidden="true"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </button>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* 3. Organizations — Individual Cards on Mobile, Clean Table on Tablet/Laptop */}
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                  {content.organizations.sectionTitle}
                </h3>
                <span className="text-xs text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums">
                  {content.organizations.items.length}
                </span>
              </div>

              <div className="space-y-3 sm:space-y-0 sm:bg-[#FFFFFF] dark:sm:bg-[#141418] sm:border sm:border-[#E4E4E7] dark:sm:border-[#27272A] sm:rounded-2xl sm:overflow-hidden sm:shadow-[0_1px_3px_rgba(9,9,11,0.03)] dark:sm:shadow-[0_1px_3px_rgba(0,0,0,0.28)]">
                {/* Desktop Column Header */}
                <div className="hidden sm:grid sm:grid-cols-12 gap-4 px-6 py-3 bg-[#F4F4F5] dark:bg-[#1C1C22] border-b border-[#E4E4E7] dark:border-[#27272A] text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                  <div className="col-span-5">{content.organizations.colOrg}</div>
                  <div className="col-span-4">{content.organizations.colRole}</div>
                  <div className="col-span-3 text-right">{content.organizations.colPeriod}</div>
                </div>

                <div className="space-y-3 sm:space-y-0 sm:divide-y sm:divide-[#E4E4E7] dark:sm:divide-[#27272A]">
                  {content.organizations.items.map((org) => (
                    <div
                      key={`${org.name}-${org.period}`}
                      className="bg-[#FFFFFF] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-4 sm:border-0 sm:rounded-none sm:px-6 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline hover:bg-[#FAFAFA] dark:hover:bg-[#18181D] transition-colors shadow-[0_1px_2px_rgba(9,9,11,0.02)] sm:shadow-none"
                    >
                      <div className="sm:col-span-5 text-base sm:text-[15px] font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                        {org.name}
                      </div>
                      <div className="sm:col-span-4 text-sm text-[#52525B] dark:text-[#D4D4D8]">
                        {org.role}
                      </div>
                      <div className="sm:col-span-3 sm:text-right text-xs sm:text-sm text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums">
                        {org.period}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Committees / Kepanitiaan — Individual Cards on Mobile, Clean Table on Tablet/Laptop */}
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                  {content.committees.sectionTitle}
                </h3>
                <span className="text-xs text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums">
                  {content.committees.items.length}
                </span>
              </div>

              <div className="space-y-3 sm:space-y-0 sm:bg-[#FFFFFF] dark:sm:bg-[#141418] sm:border sm:border-[#E4E4E7] dark:sm:border-[#27272A] sm:rounded-2xl sm:overflow-hidden sm:shadow-[0_1px_3px_rgba(9,9,11,0.03)] dark:sm:shadow-[0_1px_3px_rgba(0,0,0,0.28)]">
                <div className="hidden sm:grid sm:grid-cols-12 gap-4 px-6 py-3 bg-[#F4F4F5] dark:bg-[#1C1C22] border-b border-[#E4E4E7] dark:border-[#27272A] text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                  <div className="col-span-6">{content.committees.colEvent}</div>
                  <div className="col-span-3">{content.committees.colDate}</div>
                  <div className="col-span-3 text-right">{content.committees.colRole}</div>
                </div>

                <div className="space-y-3 sm:space-y-0 sm:divide-y sm:divide-[#E4E4E7] dark:sm:divide-[#27272A]">
                  {content.committees.items.map((item) => (
                    <div
                      key={`${item.event}-${item.date}`}
                      className="bg-[#FFFFFF] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-4 sm:border-0 sm:rounded-none sm:px-6 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline hover:bg-[#FAFAFA] dark:hover:bg-[#18181D] transition-colors shadow-[0_1px_2px_rgba(9,9,11,0.02)] sm:shadow-none"
                    >
                      <div className="sm:col-span-6 text-base sm:text-[15px] font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                        {item.event}
                      </div>
                      <div className="sm:col-span-3 text-xs sm:text-sm text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums">
                        {item.date}
                      </div>
                      <div className="sm:col-span-3 sm:text-right text-sm font-medium text-[#52525B] dark:text-[#D4D4D8]">
                        {item.role}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
