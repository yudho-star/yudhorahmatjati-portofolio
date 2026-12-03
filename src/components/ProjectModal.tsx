import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { PortfolioContent, ProjectItem } from '../data/content';
import { useMotionPreference } from '../hooks/useMotionPreference';
import { MediaSlot } from './MediaSlot';

interface ProjectModalProps {
  project: ProjectItem | null;
  labels: PortfolioContent['projects']['labels'];
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({
  project,
  labels,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const prefersReducedMotion = useMotionPreference();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    if (!previousFocusRef.current) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    }

    const focusTimer = window.setTimeout(() => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.contains(document.activeElement)) {
        dialog.focus({ preventScroll: true });
      }
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft') {
        onNavigate('prev');
        return;
      }
      if (e.key === 'ArrowRight') {
        onNavigate('next');
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  useEffect(() => {
    if (project) return;
    const prev = previousFocusRef.current;
    if (prev && typeof prev.focus === 'function') {
      prev.focus();
    }
    previousFocusRef.current = null;
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 bg-[#09090B]/60 dark:bg-black/75 backdrop-safe-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            key={project.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-3xl max-h-modal-90 overflow-y-auto overscroll-contain bg-[#FFFFFF] dark:bg-[#121216] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl shadow-xl dark:shadow-[0_24px_64px_rgba(0,0,0,0.65)] focus:outline-none"
          >
            {/* Modal Sticky Header */}
            <div className="sticky top-0 z-10 bg-[#FFFFFF]/95 dark:bg-[#121216]/95 backdrop-safe-blur backdrop-safe-panel border-b border-[#E4E4E7] dark:border-[#27272A] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5B5B63] dark:text-[#A1A1AA] font-medium">
                <span className="font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                  {project.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={labels.closeLabel}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#18181D] text-[#09090B] dark:text-[#FAFAFA] hover:bg-[#E11D48] hover:border-[#E11D48] hover:text-[#FFFFFF] active:scale-95 transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-8 space-y-6 sm:space-y-7">
              <h2
                id="modal-project-title"
                className="font-serif font-medium text-2xl sm:text-[34px] leading-[1.14] tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA] [text-wrap:balance]"
              >
                {project.title}
              </h2>

              {/* Evidence Photo + Caption */}
              <div>
                <MediaSlot
                  src={project.photo}
                  alt={project.photoAlt}
                  slotLabel={project.photoLabel}
                  width={1120}
                  height={747}
                  aspectClass="aspect-[16/10]"
                  className="rounded-xl"
                />
                <p className="mt-2.5 text-xs sm:text-sm text-[#5B5B63] dark:text-[#A1A1AA] italic">
                  {labels.evidence}: {project.photoCaption}
                </p>
              </div>

              {/* Objective & Outcome */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#E4E4E7] dark:border-[#27272A]">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                    {labels.objective}
                  </h3>
                  <p className="mt-2 text-base leading-[1.65] text-[#09090B] dark:text-[#FAFAFA]">
                    {project.objective}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                    {labels.result}
                  </h3>
                  <p className="mt-2 text-base leading-[1.65] text-[#09090B] dark:text-[#FAFAFA]">
                    {project.result}
                  </p>
                </div>
              </div>

              {/* My Contributions */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                  {labels.myWork}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.tasks.map((task) => (
                    <li
                      key={task}
                      className="flex items-start gap-3 text-base leading-[1.6] text-[#52525B] dark:text-[#D4D4D8]"
                    >
                      <span
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#E11D48] dark:bg-[#FB7185] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools (Chips) */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA] mb-3">
                  {labels.tools}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 text-xs font-medium text-[#09090B] dark:text-[#FAFAFA] bg-[#F4F4F5] dark:bg-[#1C1C22] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Prev / Next Navigation */}
              <div className="pt-5 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA] bg-[#FAFAFA] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg hover:border-[#09090B] dark:hover:border-[#FAFAFA] active:bg-[#F4F4F5] dark:active:bg-[#27272A] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{labels.prevLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA] bg-[#FAFAFA] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg hover:border-[#09090B] dark:hover:border-[#FAFAFA] active:bg-[#F4F4F5] dark:active:bg-[#27272A] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                >
                  <span>{labels.nextLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
