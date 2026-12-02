import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { Language } from '../data/content';
import { MEDIA_CONFIG } from '../data/media';

interface IntroSequenceProps {
  lang: Language;
  started: boolean;
  heroPhotoRef: RefObject<HTMLDivElement | null>;
  onComplete: () => void;
}

type IntroPhase = 'idle' | 'welcome' | 'portrait' | 'docking';

interface DockDelta {
  x: number;
  y: number;
  scale: number;
}

const SILK_IN = [0.22, 1, 0.36, 1] as const;
const CURTAIN_EASE = [0.65, 0, 0.35, 1] as const;

export function IntroSequence({
  lang,
  started,
  heroPhotoRef,
  onComplete,
}: IntroSequenceProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [phase, setPhase] = useState<IntroPhase>(started ? 'welcome' : 'idle');
  const [dockDelta, setDockDelta] = useState<DockDelta>({ x: 0, y: 0, scale: 1 });
  const introPhotoRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finishIntro]);

  useEffect(() => {
    if (!started) return;

    if (prefersReducedMotion) {
      finishIntro();
      return;
    }

    setPhase('welcome');

    let rafId = 0;
    const toPortraitTimer = window.setTimeout(() => {
      setPhase('portrait');
    }, 750);

    const toDockingTimer = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(() => {
        const introBox = introPhotoRef.current?.getBoundingClientRect();
        const targetBox = heroPhotoRef.current?.getBoundingClientRect();

        if (introBox && targetBox && introBox.width > 0) {
          const introCenterX = introBox.left + introBox.width / 2;
          const introCenterY = introBox.top + introBox.height / 2;
          const targetCenterX = targetBox.left + targetBox.width / 2;
          const targetCenterY = targetBox.top + targetBox.height / 2;

          setDockDelta({
            x: targetCenterX - introCenterX,
            y: targetCenterY - introCenterY,
            scale: targetBox.width / introBox.width,
          });
        }

        setPhase('docking');
      });
    }, 1450);

    const doneTimer = window.setTimeout(() => {
      finishIntro();
    }, 2050);

    return () => {
      window.clearTimeout(toPortraitTimer);
      window.clearTimeout(toDockingTimer);
      window.clearTimeout(doneTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [started, prefersReducedMotion, heroPhotoRef, finishIntro]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'id' ? 'Intro Portofolio' : 'Portfolio Intro'}
      className="fixed inset-0 z-[55] pointer-events-none select-none"
    >
      {/* Always-accessible Skip Intro Button */}
      <button
        type="button"
        onClick={finishIntro}
        className="pointer-events-auto fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] sm:top-6 sm:right-8 z-[75] min-h-[44px] min-w-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#52525B] dark:text-[#D4D4D8] bg-[#FFFFFF]/90 dark:bg-[#141418]/90 backdrop-blur-sm border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#E11D48] dark:hover:border-[#FB7185] hover:text-[#E11D48] dark:hover:text-[#FB7185] active:scale-[0.98] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
      >
        <span>{lang === 'id' ? 'Lewati Intro' : 'Skip Intro'}</span>
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      {/* Curtain Background Layer (Lifts upward cleanly like a curtain) */}
      <motion.div
        initial={{ y: '0%', opacity: 1 }}
        animate={
          phase === 'docking'
            ? prefersReducedMotion
              ? { opacity: 0 }
              : { y: '-100%' }
            : { y: '0%', opacity: 1 }
        }
        transition={{ duration: 0.56, ease: CURTAIN_EASE }}
        className="fixed inset-x-0 top-0 h-[100dvh] bg-[linear-gradient(160deg,#FFFFFF_0%,#FFF5F7_55%,#FAFAFA_100%)] dark:bg-[linear-gradient(160deg,#09090B_0%,#150B10_55%,#09090B_100%)] border-b border-[#E4E4E7] dark:border-[#27272A] will-change-transform"
      />

      {/* Center Stage */}
      <div className="fixed inset-0 z-[60] flex items-center justify-center px-6">
        {/* Phase 1: Welcome Text */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 6 }}
          animate={
            phase === 'welcome'
              ? { opacity: 1, scale: 1, y: 0 }
              : prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.02, y: -6 }
          }
          transition={{ duration: 0.45, ease: SILK_IN }}
          className="absolute inset-x-6 flex flex-col items-center justify-center text-center will-change-transform"
        >
          <p className="font-serif font-medium text-[clamp(1.85rem,4.6vw,3.5rem)] leading-[1.14] tracking-[-0.02em] text-[#09090B] dark:text-[#FAFAFA] max-w-[20ch]">
            {lang === 'id' ? (
              <>
                Selamat Datang di <span className="italic text-[#E11D48] dark:text-[#FB7185]">Portofolio</span> Saya
              </>
            ) : (
              <>
                Welcome to My <span className="italic text-[#E11D48] dark:text-[#FB7185]">Portfolio</span>
              </>
            )}
          </p>
        </motion.div>

        {/* Phase 2 & 3: Portrait Scale-In + Name, then Docks Seamlessly to Hero Slot */}
        <div className="relative flex flex-col items-center">
          <motion.div
            ref={introPhotoRef}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            animate={
              phase === 'idle' || phase === 'welcome'
                ? prefersReducedMotion
                  ? { opacity: 0, x: 0, y: 0, scale: 1 }
                  : { opacity: 0, scale: 0.9, x: 0, y: 0 }
                : phase === 'portrait'
                  ? { opacity: 1, scale: 1, x: 0, y: 0 }
                  : { opacity: 1, x: dockDelta.x, y: dockDelta.y, scale: dockDelta.scale }
            }
            transition={
              phase === 'docking'
                ? { duration: 0.78, ease: CURTAIN_EASE }
                : { duration: 0.58, ease: SILK_IN }
            }
            className="relative w-[210px] sm:w-[260px] lg:w-[300px] aspect-[840/1140] will-change-transform"
          >
            {/* Soft Red-Pink Diffused Aura Behind Cutout */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-16 sm:-inset-24 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.17)_0%,rgba(244,63,94,0.07)_36%,transparent_62%)] dark:bg-[radial-gradient(circle,rgba(225,29,72,0.28)_0%,rgba(244,63,94,0.12)_38%,transparent_64%)]"
            />

            <div
              style={{
                filter:
                  'drop-shadow(0 4px 14px rgba(225, 29, 72, 0.24)) drop-shadow(0 0 32px rgba(244, 63, 94, 0.14))',
              }}
              className="relative w-full h-full"
            >
              <img
                src={MEDIA_CONFIG.profilePhoto}
                alt={
                  lang === 'id'
                    ? 'Foto profil formal Yudho Rahmat Jati'
                    : 'Formal profile photo of Yudho Rahmat Jati'
                }
                style={{
                  maskImage:
                    'linear-gradient(to bottom, black 58%, rgba(0, 0, 0, 0.85) 76%, transparent 100%), linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 58%, rgba(0, 0, 0, 0.85) 76%, transparent 100%), linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
                  maskComposite: 'intersect',
                  WebkitMaskComposite: 'source-in',
                }}
                className="w-full h-full object-contain object-top select-none"
              />
            </div>
          </motion.div>

          {/* Name Underneath During Portrait Phase */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={
              phase === 'portrait'
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: -4 }
            }
            transition={{ duration: 0.32, ease: SILK_IN }}
            className="mt-5 font-serif font-medium text-2xl sm:text-[28px] tracking-[-0.02em] text-[#09090B] dark:text-[#FAFAFA] text-center will-change-transform"
          >
            <span>Yudho </span>
            <span className="italic text-[#E11D48] dark:text-[#FB7185]">Rahmat</span>
            <span> Jati</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
