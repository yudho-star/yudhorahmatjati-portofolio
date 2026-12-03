import { useEffect, useMemo, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { Cable, Layers, Network } from 'lucide-react';
import type { PortfolioContent, SkillItem, SkillLevel } from '../data/content';
import { useMotionPreference } from '../hooks/useMotionPreference';
import { useProgressiveReveal } from '../hooks/useProgressiveReveal';
import { ScrollWordReveal } from './ScrollWordReveal';

interface SkillsProps {
  content: PortfolioContent['skills'];
}

function LevelSegments({
  level,
  name,
  levelLabel,
  animateBars,
  prefersReducedMotion,
  className = 'w-20 sm:w-24 shrink-0',
}: {
  level: SkillLevel;
  name: string;
  levelLabel: string;
  animateBars: boolean;
  prefersReducedMotion: boolean;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-3 gap-1.5 ${className}`}
      role="img"
      aria-label={`${name}: ${levelLabel} (${level}/3)`}
    >
      {[1, 2, 3].map((segment) => {
        const isFilled = segment <= level;
        const shouldAnimate = isFilled && animateBars && !prefersReducedMotion;

        return (
          <div
            key={segment}
            className="h-1.5 rounded-full bg-[#F4F4F5] dark:bg-[#1C1C22] overflow-hidden"
          >
            {isFilled && (
              <span
                style={
                  shouldAnimate
                    ? { animationDelay: `${(segment - 1) * 65}ms` }
                    : undefined
                }
                className={`block h-full w-full rounded-full bg-[#09090B] dark:bg-[#FAFAFA] skill-bar-segment ${
                  shouldAnimate ? 'skill-bar-segment-animate' : ''
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function FeaturedSkillCard({
  item,
  index,
  prefersReducedMotion,
}: {
  item: SkillItem;
  index: number;
  prefersReducedMotion: boolean;
}) {
  const { ref, isRevealed } = useProgressiveReveal<HTMLDivElement>({
    threshold: 0.12,
    fallbackMs: 1500,
    resetKey: `${item.name}-${item.level}`,
  });

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 14 }}
      animate={
        isRevealed
          ? { opacity: 1, y: 0 }
          : prefersReducedMotion
            ? { opacity: 0.72 }
            : { opacity: 0.85, y: 14 }
      }
      transition={{
        duration: prefersReducedMotion ? 0.3 : 0.42,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="bg-[#FFFFFF] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#09090B]/20 dark:hover:border-[#3F3F46] rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-5 shadow-[0_1px_3px_rgba(9,9,11,0.03)] hover:shadow-[0_12px_28px_rgba(9,9,11,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.25)] dark:hover:shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-colors duration-200"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs font-medium text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#E11D48] dark:bg-[#FB7185]"
              aria-hidden="true"
            />
            <span>0{index + 1}</span>
          </div>
          <h4 className="font-serif font-medium text-2xl sm:text-[26px] leading-[1.14] tracking-[-0.01em] text-[#09090B] dark:text-[#FAFAFA]">
            {item.name}
          </h4>
        </div>
        <span className="text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA] whitespace-nowrap shrink-0">
          {item.levelLabel}
        </span>
      </div>

      <div className="w-full">
        <LevelSegments
          level={item.level}
          name={item.name}
          levelLabel={item.levelLabel}
          animateBars={isRevealed}
          prefersReducedMotion={prefersReducedMotion}
          className="w-full"
        />
      </div>
    </motion.div>
  );
}

const TOOL_ICON_MAP = {
  fiber: Cable,
  network: Network,
  software: Layers,
} as const;

export function Skills({ content }: SkillsProps) {
  const [selectedLevel, setSelectedLevel] = useState<'all' | SkillLevel>('all');
  const prefersReducedMotion = useMotionPreference();

  const filteredHardSkills = useMemo(() => {
    if (selectedLevel === 'all') return content.hardSkills;
    return content.hardSkills.filter((skill) => skill.level === selectedLevel);
  }, [content.hardSkills, selectedLevel]);

  const advancedHardSkills = useMemo(
    () => filteredHardSkills.filter((skill) => skill.level === 3),
    [filteredHardSkills]
  );

  const standardHardSkills = useMemo(
    () => filteredHardSkills.filter((skill) => skill.level < 3),
    [filteredHardSkills]
  );

  const standardReveal = useProgressiveReveal<HTMLDivElement>({
    threshold: 0.1,
    fallbackMs: 1500,
    resetKey: `${selectedLevel}-${content.hardTitle}`,
  });

  const toolsReveal = useProgressiveReveal<HTMLDivElement>({
    threshold: 0.1,
    fallbackMs: 1500,
  });

  const softReveal = useProgressiveReveal<HTMLDivElement>({
    threshold: 0.1,
    fallbackMs: 1500,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        ScrollTrigger.refresh();
      } catch {
        // Ignore ScrollTrigger errors on constrained browsers
      }
    }, 140);
    return () => window.clearTimeout(timer);
  }, [selectedLevel]);

  return (
    <section
      id="keahlian"
      className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#09090B] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Anchor */}
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <div className="font-serif text-5xl sm:text-6xl leading-none text-[#09090B] dark:text-[#FAFAFA] tabular-nums">
              {content.number}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
              <span className="w-4 h-[1.5px] bg-[#E11D48] dark:bg-[#FB7185]" aria-hidden="true" />
              <span>{content.kicker}</span>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E4E4E7] dark:border-[#27272A] space-y-3">
              {content.levelLegend.map((item) => (
                <div key={item.level} className="flex items-center justify-between text-xs">
                  <span className="text-[#52525B] dark:text-[#D4D4D8] font-medium">
                    {item.label}
                  </span>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {[1, 2, 3].map((seg) => (
                      <span
                        key={seg}
                        className={`w-4 h-1 rounded-full ${
                          seg <= item.level
                            ? 'bg-[#09090B] dark:bg-[#FAFAFA]'
                            : 'bg-[#E4E4E7] dark:bg-[#27272A]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Main Content */}
          <div className="lg:col-span-9 space-y-14">
            <div>
              <ScrollWordReveal
                text={content.title}
                as="h2"
                accentWord={content.accentWord}
                className="font-serif font-medium text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.12] tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA]"
              />
              <p className="mt-4 text-base leading-[1.65] text-[#52525B] dark:text-[#D4D4D8] max-w-[65ch]">
                {content.subtitle}
              </p>
            </div>

            {/* 1. Hard Skills */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E4E4E7] dark:border-[#27272A] mb-6">
                <div className="flex items-baseline gap-2.5">
                  <h3 className="text-lg font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                    {content.hardTitle}
                  </h3>
                  <span className="text-xs font-medium text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums">
                    {filteredHardSkills.length}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label={content.hardTitle}
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F4F5] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] rounded-xl self-start sm:self-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedLevel === 'all'}
                    onClick={() => setSelectedLevel('all')}
                    className={`min-h-[44px] md:min-h-[36px] px-3 min-[390px]:px-3.5 py-2 md:py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                      selectedLevel === 'all'
                        ? 'bg-[#FFFFFF] dark:bg-[#27272A] text-[#09090B] dark:text-[#FAFAFA] shadow-xs'
                        : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    {content.allLevelsLabel}
                  </button>

                  {content.levelLegend.map((lvl) => {
                    const isActive = selectedLevel === lvl.level;
                    return (
                      <button
                        key={lvl.level}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedLevel(lvl.level)}
                        className={`min-h-[44px] md:min-h-[36px] px-3 min-[390px]:px-3.5 py-2 md:py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                          isActive
                            ? 'bg-[#FFFFFF] dark:bg-[#27272A] text-[#09090B] dark:text-[#FAFAFA] shadow-xs'
                            : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA]'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Featured Mahir Cards */}
              {advancedHardSkills.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  {advancedHardSkills.map((skill, idx) => (
                    <FeaturedSkillCard
                      key={`${selectedLevel}-${skill.name}`}
                      item={skill}
                      index={idx}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  ))}
                </div>
              )}

              {/* Mobile: Individual Cards | Tablet/Desktop: 2-Column Matrix */}
              {standardHardSkills.length > 0 && (
                <motion.div
                  ref={standardReveal.ref}
                  initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 14 }}
                  animate={
                    standardReveal.isRevealed
                      ? { opacity: 1, y: 0 }
                      : prefersReducedMotion
                        ? { opacity: 0.72 }
                        : { opacity: 0.85, y: 14 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0.3 : 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-2.5 sm:space-y-0 sm:bg-[#FFFFFF] dark:sm:bg-[#141418] sm:border sm:border-[#E4E4E7] dark:sm:border-[#27272A] sm:rounded-2xl sm:overflow-hidden sm:shadow-[0_1px_3px_rgba(9,9,11,0.03)] dark:sm:shadow-[0_1px_3px_rgba(0,0,0,0.25)]"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-0">
                    {standardHardSkills.map((skill, idx) => (
                      <div
                        key={`${selectedLevel}-${skill.name}`}
                        className={`bg-[#FFFFFF] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-4 sm:rounded-none sm:border-0 sm:px-6 sm:py-4 flex items-center justify-between gap-4 sm:border-b sm:border-[#E4E4E7] dark:sm:border-[#27272A] hover:bg-[#FAFAFA] dark:hover:bg-[#18181D] transition-colors ${
                          idx % 2 === 0 ? 'md:border-r md:border-[#E4E4E7] dark:md:border-[#27272A]' : ''
                        } ${
                          idx >= standardHardSkills.length - (standardHardSkills.length % 2 === 0 ? 2 : 1)
                            ? 'md:border-b-0'
                            : ''
                        } ${idx === standardHardSkills.length - 1 ? 'sm:border-b-0' : ''}`}
                      >
                        <div className="min-w-0">
                          <div className="text-base sm:text-[15px] font-medium leading-snug text-[#09090B] dark:text-[#FAFAFA]">
                            {skill.name}
                          </div>
                          <div className="text-xs text-[#5B5B63] dark:text-[#A1A1AA] mt-0.5">
                            {skill.levelLabel}
                          </div>
                        </div>
                        <LevelSegments
                          level={skill.level}
                          name={skill.name}
                          levelLabel={skill.levelLabel}
                          animateBars={standardReveal.isRevealed}
                          prefersReducedMotion={prefersReducedMotion}
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* 2. Tools Specification Sheet (1-col Mobile, 2-col Tablet, 3-col Laptop) */}
            <div>
              <div className="flex items-baseline justify-between pb-4 border-b border-[#E4E4E7] dark:border-[#27272A] mb-6">
                <h3 className="text-lg font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                  {content.toolsTitle}
                </h3>
                <span className="text-xs font-medium text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums">
                  0{content.tools.length}
                </span>
              </div>

              <motion.div
                ref={toolsReveal.ref}
                initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 16 }}
                animate={
                  toolsReveal.isRevealed
                    ? { opacity: 1, y: 0 }
                    : prefersReducedMotion
                      ? { opacity: 0.72 }
                      : { opacity: 0.85, y: 16 }
                }
                transition={{ duration: prefersReducedMotion ? 0.3 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FFFFFF] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E4E7] dark:divide-[#27272A] shadow-[0_1px_3px_rgba(9,9,11,0.03)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.25)]"
              >
                {content.tools.map((group, idx) => {
                  const Icon = TOOL_ICON_MAP[group.id];
                  const isThirdOnTablet =
                    idx === 2
                      ? 'md:col-span-2 md:border-t md:border-[#E4E4E7] dark:md:border-[#27272A] lg:col-span-1 lg:border-t-0'
                      : '';
                  return (
                    <div key={group.id} className={`p-5 sm:p-6 ${isThirdOnTablet}`}>
                      <div className="flex items-center justify-between pb-3.5 border-b border-[#E4E4E7] dark:border-[#27272A]">
                        <h4 className="font-serif font-medium text-2xl leading-tight text-[#09090B] dark:text-[#FAFAFA]">
                          {group.category}
                        </h4>
                        <Icon
                          className="w-4 h-4 text-[#E11D48] dark:text-[#FB7185] shrink-0"
                          aria-hidden="true"
                        />
                      </div>

                      <ul className="mt-3.5 space-y-2">
                        {group.items.map((tool) => (
                          <li
                            key={tool}
                            className="text-base sm:text-[15px] leading-snug text-[#52525B] dark:text-[#D4D4D8] flex items-center gap-2.5"
                          >
                            <span
                              className="w-1 h-1 rounded-full bg-[#71717A] dark:bg-[#A1A1AA] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{tool}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            {/* 3. Soft Skills Matrix */}
            <div ref={softReveal.ref}>
              <div className="flex items-baseline justify-between pb-4 border-b border-[#E4E4E7] dark:border-[#27272A] mb-6">
                <h3 className="text-lg font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                  {content.softTitle}
                </h3>
                <span className="text-xs font-medium text-[#5B5B63] dark:text-[#A1A1AA] tabular-nums">
                  {content.softSkills.length}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                {content.softSkills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 14 }}
                    animate={
                      softReveal.isRevealed
                        ? { opacity: 1, y: 0 }
                        : prefersReducedMotion
                          ? { opacity: 0.72 }
                          : { opacity: 0.85, y: 14 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0.3 : 0.4,
                      delay: prefersReducedMotion ? 0 : idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    className="bg-[#FFFFFF] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#09090B]/20 dark:hover:border-[#3F3F46] rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 shadow-[0_1px_3px_rgba(9,9,11,0.03)] hover:shadow-[0_8px_24px_rgba(9,9,11,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.25)] dark:hover:shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition-colors duration-200"
                  >
                    <div className="min-w-0">
                      <h4 className="text-base sm:text-[15px] font-semibold leading-snug text-[#09090B] dark:text-[#FAFAFA]">
                        {skill.name}
                      </h4>
                      <span className="text-xs text-[#5B5B63] dark:text-[#A1A1AA] mt-0.5 block">
                        {skill.levelLabel}
                      </span>
                    </div>
                    <LevelSegments
                      level={skill.level}
                      name={skill.name}
                      levelLabel={skill.levelLabel}
                      animateBars={softReveal.isRevealed}
                      prefersReducedMotion={prefersReducedMotion}
                    />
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
