import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioContent, ProjectItem } from '../data/content';
import { useMotionPreference } from '../hooks/useMotionPreference';
import { useProgressiveReveal } from '../hooks/useProgressiveReveal';
import { MediaSlot } from './MediaSlot';
import { ScrollWordReveal } from './ScrollWordReveal';

interface ProjectsProps {
  content: PortfolioContent['projects'];
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ content, onSelectProject }: ProjectsProps) {
  const prefersReducedMotion = useMotionPreference();
  const [featuredProject, ...secondaryProjects] = content.items;
  const featuredReveal = useProgressiveReveal<HTMLElement>({
    threshold: 0.12,
    fallbackMs: 1500,
  });
  const gridReveal = useProgressiveReveal<HTMLDivElement>({
    threshold: 0.1,
    fallbackMs: 1500,
  });

  return (
    <section
      id="proyek"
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

          {/* Heading + Intro */}
          <div className="lg:col-span-9">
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
        </div>

        {/* Asymmetric Editorial Bento Grid: 1 Featured Wide Card + 2 Balanced Cards */}
        <div className="mt-10 sm:mt-14 space-y-6">
          {featuredProject && (
            <motion.article
              ref={featuredReveal.ref}
              initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 16 }}
              animate={
                featuredReveal.isRevealed
                  ? { opacity: 1, y: 0 }
                  : prefersReducedMotion
                    ? { opacity: 0.72 }
                    : { opacity: 0.85, y: 16 }
              }
              transition={{ duration: prefersReducedMotion ? 0.3 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
              className="group bg-[#FAFAFA] dark:bg-[#18181D] hover:bg-[#FFFFFF] dark:hover:bg-[#1E1E24] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#09090B]/20 dark:hover:border-[#3F3F46] rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(9,9,11,0.03)] hover:shadow-[0_18px_40px_-14px_rgba(9,9,11,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.28)] dark:hover:shadow-[0_20px_44px_-14px_rgba(0,0,0,0.55)] transition-colors duration-200"
            >
              <button
                type="button"
                onClick={() => onSelectProject(featuredProject)}
                className="text-left w-full p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-stretch cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E11D48]"
              >
                <div className="lg:col-span-7 flex flex-col">
                  <div className="rounded-xl overflow-hidden">
                    <MediaSlot
                      src={featuredProject.photo}
                      alt={featuredProject.photoAlt}
                      slotLabel={featuredProject.photoLabel}
                      aspectClass="aspect-[16/10]"
                      width={1120}
                      height={747}
                      imgClassName={
                        prefersReducedMotion
                          ? 'object-center'
                          : 'object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
                      }
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-[#5B5B63] dark:text-[#A1A1AA] italic">
                    {featuredProject.photoCaption}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-6 py-0.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5B5B63] dark:text-[#A1A1AA] font-medium">
                      <span className="text-[#E11D48] dark:text-[#FB7185] font-semibold tabular-nums">
                        {featuredProject.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#09090B] dark:text-[#FAFAFA] font-medium">
                        {featuredProject.duration}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredProject.role}</span>
                    </div>

                    <h3 className="mt-3.5 font-serif font-medium text-2xl sm:text-[31px] leading-[1.15] tracking-[-0.018em] text-[#09090B] dark:text-[#FAFAFA] [text-wrap:balance]">
                      {featuredProject.title}
                    </h3>

                    <p className="mt-3.5 text-[15px] sm:text-base leading-[1.65] text-[#52525B] dark:text-[#D4D4D8]">
                      {featuredProject.objective}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E4E4E7] dark:border-[#27272A] space-y-4">
                    <div className="text-xs leading-relaxed text-[#5B5B63] dark:text-[#A1A1AA]">
                      {featuredProject.tools.join(' · ')}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs sm:text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] group-hover:text-[#E11D48] dark:group-hover:text-[#FB7185] transition-colors whitespace-nowrap">
                        {content.openDetailLabel}
                      </span>
                      <span
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E4E4E7] dark:border-[#27272A] bg-[#FFFFFF] dark:bg-[#111115] text-[#52525B] dark:text-[#A1A1AA] group-hover:border-[#E11D48] group-hover:bg-[#E11D48] group-hover:text-[#FFFFFF] transition-colors duration-200 shrink-0"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </motion.article>
          )}

          {/* 2 Balanced Cards Below */}
          <div ref={gridReveal.ref} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {secondaryProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 16 }}
                animate={
                  gridReveal.isRevealed
                    ? { opacity: 1, y: 0 }
                    : prefersReducedMotion
                      ? { opacity: 0.72 }
                      : { opacity: 0.85, y: 16 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.3 : 0.45,
                  delay: prefersReducedMotion ? 0 : (idx + 1) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
                className="group bg-[#FAFAFA] dark:bg-[#18181D] hover:bg-[#FFFFFF] dark:hover:bg-[#1E1E24] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#09090B]/20 dark:hover:border-[#3F3F46] rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_1px_3px_rgba(9,9,11,0.03)] hover:shadow-[0_16px_36px_-14px_rgba(9,9,11,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.28)] dark:hover:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)] transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left w-full h-full flex flex-col justify-between gap-6 p-5 sm:p-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E11D48]"
                >
                  <div>
                    <div className="rounded-xl overflow-hidden">
                      <MediaSlot
                        src={project.photo}
                        alt={project.photoAlt}
                        slotLabel={project.photoLabel}
                        aspectClass="aspect-[16/10]"
                        width={1120}
                        height={747}
                        imgClassName={
                          prefersReducedMotion
                            ? 'object-center'
                            : 'object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
                        }
                      />
                    </div>
                    <p className="mt-2.5 text-xs text-[#5B5B63] dark:text-[#A1A1AA] italic">
                      {project.photoCaption}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5B5B63] dark:text-[#A1A1AA] font-medium">
                      <span className="text-[#E11D48] dark:text-[#FB7185] font-semibold tabular-nums">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#09090B] dark:text-[#FAFAFA] font-medium">
                        {project.duration}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif font-medium text-[22px] sm:text-2xl leading-[1.2] tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA] [text-wrap:balance]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-[15px] sm:text-base leading-[1.65] text-[#52525B] dark:text-[#D4D4D8]">
                      {project.objective}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] w-full space-y-4">
                    <div className="text-xs leading-relaxed text-[#5B5B63] dark:text-[#A1A1AA]">
                      {project.tools.join(' · ')}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs sm:text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] group-hover:text-[#E11D48] dark:group-hover:text-[#FB7185] transition-colors whitespace-nowrap">
                        {content.openDetailLabel}
                      </span>
                      <span
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E4E4E7] dark:border-[#27272A] bg-[#FFFFFF] dark:bg-[#111115] text-[#52525B] dark:text-[#A1A1AA] group-hover:border-[#E11D48] group-hover:bg-[#E11D48] group-hover:text-[#FFFFFF] transition-colors duration-200 shrink-0"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
