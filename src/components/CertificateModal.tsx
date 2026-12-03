import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Award, X } from 'lucide-react';
import type { AchievementItem } from '../data/content';
import { useMotionPreference } from '../hooks/useMotionPreference';

interface CertificateModalProps {
  achievement: AchievementItem | null;
  labels: {
    modalTitle: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
  };
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function CertificateModal({
  achievement,
  labels,
  onClose,
  onNavigate,
}: CertificateModalProps) {
  const prefersReducedMotion = useMotionPreference();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!achievement) return;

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
  }, [achievement, onClose, onNavigate]);

  useEffect(() => {
    if (achievement) return;
    const prev = previousFocusRef.current;
    if (prev && typeof prev.focus === 'function') {
      prev.focus();
    }
    previousFocusRef.current = null;
  }, [achievement]);

  const hasError = achievement ? failedSrc === achievement.certificateSrc : false;

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          key="certificate-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-certificate-title"
          className="fixed inset-0 z-50 bg-[#09090B]/65 dark:bg-black/80 backdrop-safe-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            key={achievement.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-4xl max-h-modal-92 overflow-y-auto overscroll-contain bg-[#FFFFFF] dark:bg-[#121216] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl shadow-2xl dark:shadow-[0_24px_64px_rgba(0,0,0,0.7)] focus:outline-none"
          >
            {/* Modal Sticky Header */}
            <div className="sticky top-0 z-10 bg-[#FFFFFF]/95 dark:bg-[#121216]/95 backdrop-safe-blur backdrop-safe-panel border-b border-[#E4E4E7] dark:border-[#27272A] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5B5B63] dark:text-[#A1A1AA] font-medium">
                <span className="font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                  {labels.modalTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span>{achievement.issuer}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#E11D48] dark:text-[#FB7185] font-semibold">
                  {achievement.year}
                </span>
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

            <div className="p-4 sm:p-8 space-y-5 sm:space-y-6">
              <h2
                id="modal-certificate-title"
                className="font-serif font-medium text-xl sm:text-[28px] leading-[1.18] tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA] [text-wrap:balance]"
              >
                {achievement.title}
              </h2>

              {/* Uncropped Gallery-Matted Certificate Frame */}
              <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-[#27272A] rounded-xl p-3 sm:p-6 flex items-center justify-center">
                {!hasError && achievement.certificateSrc ? (
                  <img
                    src={achievement.certificateSrc}
                    alt={achievement.certificateAlt}
                    width={1224}
                    height={816}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedSrc(achievement.certificateSrc)}
                    className="w-full max-h-cert-safe object-contain rounded-lg ring-1 ring-[#09090B]/10 dark:ring-white/10 shadow-[0_12px_36px_-10px_rgba(9,9,11,0.14)] dark:shadow-[0_16px_42px_-10px_rgba(0,0,0,0.65)] bg-[#FFFFFF]"
                  />
                ) : (
                  <div className="py-16 px-6 flex flex-col items-center text-center">
                    <Award
                      className="w-8 h-8 text-[#E11D48] dark:text-[#FB7185] mb-3"
                      aria-hidden="true"
                    />
                    <div className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                      {achievement.certificateLabel}
                    </div>
                    <p className="mt-1 text-xs text-[#5B5B63] dark:text-[#A1A1AA] max-w-[34ch]">
                      {achievement.certificateAlt}
                    </p>
                  </div>
                )}
              </div>

              {/* Prev / Next Certificate Navigation */}
              <div className="pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between gap-4">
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
