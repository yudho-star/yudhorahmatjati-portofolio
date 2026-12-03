import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Language } from '../data/content';
import { MEDIA_CONFIG } from '../data/media';
import { useMotionPreference } from '../hooks/useMotionPreference';

interface IntroSequenceProps {
  lang: Language;
  started: boolean;
  startMode?: 'normal' | 'skip';
  heroPhotoRef: RefObject<HTMLDivElement | null>;
  onBackdropReveal: () => void;
  onNavbarReveal: () => void;
  onHeroTextReveal: () => void;
  onPhotoHandedOver: () => void;
  onFastModeStart?: () => void;
  onComplete: () => void;
}

type VisualStage =
  | 'idle'
  | 'welcome'
  | 'portrait'
  | 'exiting'
  | 'exiting-fast'
  | 'reduced-fade';

const INTRO_MASK_STYLE = {
  maskImage:
    'linear-gradient(to bottom, black 58%, rgba(0, 0, 0, 0.85) 76%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, black 58%, rgba(0, 0, 0, 0.85) 76%, transparent 100%)',
} as const;

export function IntroSequence({
  lang,
  started,
  startMode = 'normal',
  heroPhotoRef,
  onBackdropReveal,
  onNavbarReveal,
  onHeroTextReveal,
  onPhotoHandedOver,
  onFastModeStart,
  onComplete,
}: IntroSequenceProps) {
  const prefersReducedMotion = useMotionPreference();
  const [stage, setStage] = useState<VisualStage>('idle');
  const [overlayVisible, setOverlayVisible] = useState(true);
  const [overlayDurationMs, setOverlayDurationMs] = useState(700);
  const [skipFading, setSkipFading] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const introPhotoOuterRef = useRef<HTMLDivElement | null>(null);
  const introPhotoInnerRef = useRef<HTMLDivElement | null>(null);

  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const flipAnimRef = useRef<Animation | null>(null);
  const exitStartedRef = useRef(false);
  const photoSwappedRef = useRef(false);
  const completedRef = useRef(false);

  const callbacksRef = useRef({
    onBackdropReveal,
    onNavbarReveal,
    onHeroTextReveal,
    onPhotoHandedOver,
    onFastModeStart,
    onComplete,
  });

  useEffect(() => {
    callbacksRef.current = {
      onBackdropReveal,
      onNavbarReveal,
      onHeroTextReveal,
      onPhotoHandedOver,
      onFastModeStart,
      onComplete,
    };
  }, [
    onBackdropReveal,
    onNavbarReveal,
    onHeroTextReveal,
    onPhotoHandedOver,
    onFastModeStart,
    onComplete,
  ]);

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const performAtomicPhotoSwap = useCallback(() => {
    if (photoSwappedRef.current) return;
    photoSwappedRef.current = true;

    const introEl = introPhotoOuterRef.current;
    const targetEl = heroPhotoRef.current;

    const commitSwap = () => {
      if (targetEl) {
        targetEl.style.opacity = '1';
        targetEl.style.visibility = 'visible';
      }
      if (introEl) {
        introEl.style.opacity = '0';
        introEl.style.visibility = 'hidden';
        introEl.style.willChange = 'auto';
      }
      callbacksRef.current.onPhotoHandedOver();
    };

    if (typeof window.requestAnimationFrame === 'function') {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        commitSwap();
      });
    } else {
      commitSwap();
    }
  }, [heroPhotoRef]);

  const finishAll = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    performAtomicPhotoSwap();

    if (overlayRef.current) {
      overlayRef.current.style.willChange = 'auto';
    }
    if (introPhotoInnerRef.current) {
      introPhotoInnerRef.current.style.willChange = 'auto';
    }

    callbacksRef.current.onComplete();
  }, [performAtomicPhotoSwap]);

  const runExitChoreography = useCallback(
    (fast: boolean) => {
      if (exitStartedRef.current || completedRef.current) return;
      exitStartedRef.current = true;
      clearScheduled();

      if (fast) {
        callbacksRef.current.onFastModeStart?.();
      }

      // 0 ms: Skip button fades out immediately (well before Navbar appears),
      // intro text fades out + rises (-12px), and background aura softens out
      setSkipFading(true);
      setStage(fast ? 'exiting-fast' : 'exiting');
      setOverlayDurationMs(fast ? 300 : 700);

      const flipStartDelay = fast ? 70 : 300;
      const flipDuration = fast ? 350 : 900;
      const overlayFadeDelay = fast ? 120 : 400;
      const backdropDelay = fast ? 220 : 700;
      const navbarDelay = fast ? 260 : 900;
      const heroTextDelay = fast ? 300 : 1000;
      const doneDelay = fast ? 640 : 1880;

      // 300 ms (or 70 ms fast): FLIP shared-element photo flight (pure transform: translate3d + scale)
      scheduleTimer(() => {
        const introEl = introPhotoOuterRef.current;
        const targetEl = heroPhotoRef.current;

        if (!introEl || !targetEl) {
          performAtomicPhotoSwap();
          return;
        }

        try {
          const introBox = introEl.getBoundingClientRect();
          const targetBox = targetEl.getBoundingClientRect();

          if (introBox.width <= 0 || targetBox.width <= 0) {
            performAtomicPhotoSwap();
            return;
          }

          const introCenterX = introBox.left + introBox.width / 2;
          const introCenterY = introBox.top + introBox.height / 2;
          const targetCenterX = targetBox.left + targetBox.width / 2;
          const targetCenterY = targetBox.top + targetBox.height / 2;

          const dx = targetCenterX - introCenterX;
          const dy = targetCenterY - introCenterY;
          const ds = targetBox.width / introBox.width;

          introEl.style.willChange = 'transform, opacity';

          const fromTransform = 'translate3d(0px, 0px, 0) scale(1)';
          const toTransform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${ds.toFixed(4)})`;

          if (typeof introEl.animate === 'function') {
            const anim = introEl.animate(
              [{ transform: fromTransform }, { transform: toTransform }],
              {
                duration: flipDuration,
                easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
                fill: 'forwards',
              }
            );
            flipAnimRef.current = anim;

            const guardId = scheduleTimer(() => {
              performAtomicPhotoSwap();
            }, flipDuration + 32);

            anim.finished
              .then(() => {
                window.clearTimeout(guardId);
                performAtomicPhotoSwap();
              })
              .catch(() => {
                window.clearTimeout(guardId);
                performAtomicPhotoSwap();
              });
          } else {
            introEl.style.transition = `transform ${flipDuration}ms cubic-bezier(0.65, 0, 0.35, 1)`;
            introEl.style.transform = toTransform;
            scheduleTimer(() => {
              performAtomicPhotoSwap();
            }, flipDuration);
          }
        } catch {
          performAtomicPhotoSwap();
        }
      }, flipStartDelay);

      // 400 ms (or 120 ms fast): Smooth full-overlay opacity fade (no clip-path or sliding box edge)
      scheduleTimer(() => {
        if (overlayRef.current) {
          overlayRef.current.style.willChange = 'opacity';
        }
        setOverlayVisible(false);
      }, overlayFadeDelay);

      // 700 ms (or 220 ms fast): Pink glow & orbital rings scale 0.95 -> 1 + fade in
      scheduleTimer(() => {
        callbacksRef.current.onBackdropReveal();
      }, backdropDelay);

      // 900 ms (or 260 ms fast): Navbar descends smoothly (-8px -> 0) + fades in
      scheduleTimer(() => {
        callbacksRef.current.onNavbarReveal();
      }, navbarDelay);

      // 1000 ms (or 300 ms fast): Hero foreground text & buttons stagger in (80 ms step / 30 ms fast)
      scheduleTimer(() => {
        callbacksRef.current.onHeroTextReveal();
      }, heroTextDelay);

      // 1880 ms (or 640 ms fast): All choreography settled — unmount overlay & unlock Hero dynamics
      scheduleTimer(() => {
        finishAll();
      }, doneDelay);
    },
    [clearScheduled, finishAll, heroPhotoRef, performAtomicPhotoSwap, scheduleTimer]
  );

  const handleSkipClick = useCallback(() => {
    if (completedRef.current || exitStartedRef.current) return;

    if (prefersReducedMotion) {
      finishAll();
      return;
    }

    runExitChoreography(true);
  }, [finishAll, prefersReducedMotion, runExitChoreography]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkipClick();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSkipClick]);

  useEffect(() => {
    if (!started) return;
    clearScheduled();

    if (prefersReducedMotion) {
      setStage('reduced-fade');
      setSkipFading(true);
      setOverlayDurationMs(400);

      callbacksRef.current.onBackdropReveal();
      callbacksRef.current.onNavbarReveal();
      callbacksRef.current.onHeroTextReveal();
      performAtomicPhotoSwap();

      scheduleTimer(() => {
        setOverlayVisible(false);
      }, 16);

      scheduleTimer(() => {
        finishAll();
      }, 420);

      return clearScheduled;
    }

    if (startMode === 'skip') {
      setStage('portrait');
      scheduleTimer(() => {
        runExitChoreography(true);
      }, 16);
      return clearScheduled;
    }

    // Normal opening: Welcome -> Portrait + Name -> 7-step Staggered FLIP Choreography
    setStage('welcome');

    scheduleTimer(() => {
      setStage('portrait');
    }, 820);

    scheduleTimer(() => {
      runExitChoreography(false);
    }, 1620);

    return () => {
      clearScheduled();
      try {
        flipAnimRef.current?.cancel();
      } catch {
        // Ignore animation cancel errors
      }
    };
  }, [
    started,
    startMode,
    prefersReducedMotion,
    clearScheduled,
    scheduleTimer,
    runExitChoreography,
    performAtomicPhotoSwap,
    finishAll,
  ]);

  const showWelcome = stage === 'welcome' || stage === 'reduced-fade';
  const showPortrait = stage === 'portrait' || stage === 'exiting' || stage === 'exiting-fast';
  const isExiting = stage === 'exiting' || stage === 'exiting-fast';
  const isFast = stage === 'exiting-fast';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'id' ? 'Intro Portofolio' : 'Portfolio Intro'}
      className="fixed inset-0 z-[55] pointer-events-none select-none"
    >
      {/* Skip Intro Button (fades out at exit t=0ms well before Navbar fades in) */}
      <button
        type="button"
        onClick={handleSkipClick}
        style={{
          opacity: skipFading ? 0 : 1,
          pointerEvents: skipFading ? 'none' : 'auto',
          transitionProperty: 'opacity, border-color, color',
          transitionDuration: isFast ? '110ms' : '160ms',
          transitionTimingFunction: 'ease-out',
        }}
        className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] sm:top-6 sm:right-8 z-[75] min-h-[44px] min-w-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#52525B] dark:text-[#D4D4D8] bg-[#FFFFFF]/95 dark:bg-[#141418]/95 border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#E11D48] dark:hover:border-[#FB7185] hover:text-[#E11D48] dark:hover:text-[#FB7185] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
      >
        <span>{lang === 'id' ? 'Lewati Intro' : 'Skip Intro'}</span>
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      {/* Pure Opacity-Fading Overlay Backdrop (NO clip-path, NO sliding rectangular edge) */}
      <div
        ref={overlayRef}
        style={{
          opacity: overlayVisible ? 1 : 0,
          transitionProperty: 'opacity',
          transitionDuration: `${overlayDurationMs}ms`,
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="fixed inset-x-0 top-0 h-dvh-safe bg-[linear-gradient(160deg,#FFFFFF_0%,#FFF5F7_55%,#FAFAFA_100%)] dark:bg-[linear-gradient(160deg,#09090B_0%,#150B10_55%,#09090B_100%)]"
      />

      {/* Center Stage */}
      <div className="fixed inset-0 z-[60] flex items-center justify-center px-6">
        {/* Phase 1: Welcome Text */}
        <div
          style={{
            opacity: stage === 'welcome' ? 1 : 0,
            transform: prefersReducedMotion
              ? 'none'
              : stage === 'welcome'
                ? 'translate3d(0, 0, 0)'
                : showWelcome
                  ? 'translate3d(0, 8px, 0)'
                  : 'translate3d(0, -12px, 0)',
            transitionProperty: 'opacity, transform',
            transitionDuration: prefersReducedMotion
              ? '320ms'
              : stage === 'welcome'
                ? '380ms'
                : isFast
                  ? '160ms'
                  : '400ms',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="absolute inset-x-6 flex flex-col items-center justify-center text-center pointer-events-none"
        >
          <p className="font-serif font-medium text-[clamp(1.85rem,4.6vw,3.5rem)] leading-[1.14] tracking-[-0.02em] text-[#09090B] dark:text-[#FAFAFA] max-w-[20ch]">
            {lang === 'id' ? (
              <>
                Selamat Datang di{' '}
                <span className="italic text-[#E11D48] dark:text-[#FB7185]">Portofolio</span> Saya
              </>
            ) : (
              <>
                Welcome to My{' '}
                <span className="italic text-[#E11D48] dark:text-[#FB7185]">Portfolio</span>
              </>
            )}
          </p>
        </div>

        {/* Phase 2 & 3: Centered Portrait (unscaled outer box for exact FLIP) + Name below */}
        {!prefersReducedMotion && (
          <div className="relative flex flex-col items-center">
            {/* Soft Pink Diffused Aura fades out gracefully before Hero backdrop glow arrives */}
            <div
              aria-hidden="true"
              style={{
                opacity: stage === 'portrait' ? 1 : 0,
                transitionProperty: 'opacity',
                transitionDuration: isFast ? '180ms' : '480ms',
                transitionTimingFunction: 'ease-out',
              }}
              className="pointer-events-none absolute -inset-12 sm:-inset-20 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.18)_0%,rgba(244,63,94,0.07)_38%,transparent_64%)] dark:bg-[radial-gradient(circle,rgba(225,29,72,0.28)_0%,rgba(244,63,94,0.12)_38%,transparent_64%)]"
            />

            {/* Outer FLIP Container: strictly transform:none until WAAPI FLIP animates translate3d + scale */}
            <div
              ref={introPhotoOuterRef}
              className="relative w-[210px] sm:w-[260px] lg:w-[300px] aspect-[840/1140]"
            >
              {/* Inner Opening Fade/Scale Wrapper (keeps outer FLIP bounding box exact at all times) */}
              <div
                ref={introPhotoInnerRef}
                style={{
                  opacity: showPortrait ? 1 : 0,
                  transform: showPortrait ? 'scale(1)' : 'scale(0.95)',
                  transitionProperty: 'opacity, transform',
                  transitionDuration: isFast ? '90ms' : '420ms',
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  willChange: stage === 'portrait' ? 'transform, opacity' : 'auto',
                }}
                className="relative w-full h-full"
              >
                <img
                  src={MEDIA_CONFIG.profilePhoto}
                  alt={
                    lang === 'id'
                      ? 'Foto profil formal realistis Yudho Rahmat Jati'
                      : 'Formal realistic profile photo of Yudho Rahmat Jati'
                  }
                  width={780}
                  height={1059}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  draggable={false}
                  style={INTRO_MASK_STYLE}
                  className="relative w-full h-full object-contain object-bottom select-none"
                />
              </div>
            </div>

            {/* Name Underneath (positioned cleanly below photo so fading it causes zero sibling reflow) */}
            <div
              style={{
                opacity: stage === 'portrait' ? 1 : 0,
                transform: isExiting
                  ? 'translate3d(0, -12px, 0)'
                  : stage === 'portrait'
                    ? 'translate3d(0, 0, 0)'
                    : 'translate3d(0, 10px, 0)',
                transitionProperty: 'opacity, transform',
                transitionDuration: isFast ? '160ms' : isExiting ? '400ms' : '380ms',
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute top-full inset-x-[-40%] mt-5 font-serif font-medium text-2xl sm:text-[28px] tracking-[-0.02em] text-[#09090B] dark:text-[#FAFAFA] text-center whitespace-nowrap"
            >
              <span>Yudho </span>
              <span className="italic text-[#E11D48] dark:text-[#FB7185]">Rahmat</span>
              <span> Jati</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
