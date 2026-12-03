import { useEffect } from 'react';
import { motion } from 'motion/react';
import type { Language } from '../data/content';
import { MEDIA_CONFIG } from '../data/media';
import { useMotionPreference } from '../hooks/useMotionPreference';

interface LoadingScreenProps {
  lang?: Language;
  onComplete: () => void;
  onSkip?: () => void;
}

function preloadAndDecodeImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    if (!src || typeof Image === 'undefined') {
      resolve();
      return;
    }

    const img = new Image();
    img.decoding = 'async';
    img.src = src;

    const finish = () => resolve();

    const tryDecode = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };

    if (img.complete) {
      tryDecode();
      return;
    }

    img.onload = tryDecode;
    img.onerror = finish;
  });
}

export function LoadingScreen({ lang = 'id', onComplete, onSkip }: LoadingScreenProps) {
  const prefersReducedMotion = useMotionPreference();

  useEffect(() => {
    let cancelled = false;
    const minDuration = prefersReducedMotion ? 120 : 480;

    const minDelayPromise = new Promise<void>((resolve) => {
      window.setTimeout(resolve, minDuration);
    });

    const decodePromise = Promise.race([
      Promise.all([
        preloadAndDecodeImage(MEDIA_CONFIG.profilePhoto),
        preloadAndDecodeImage(MEDIA_CONFIG.profilePhotoAnime),
      ]).then(() => undefined),
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, 1800);
      }),
    ]);

    Promise.all([minDelayPromise, decodePromise]).then(() => {
      if (!cancelled) {
        onComplete();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [prefersReducedMotion, onComplete]);

  useEffect(() => {
    if (!onSkip) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSkip();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSkip]);

  const nameTokens = [
    { text: 'Yudho', accent: false },
    { text: 'Rahmat', accent: true },
    { text: 'Jati', accent: false },
  ];

  return (
    <motion.div
      key="portfolio-loader"
      role="status"
      aria-live="polite"
      aria-label="Yudho Rahmat Jati"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: prefersReducedMotion ? 0.1 : 0.22, ease: [0.16, 1, 0.3, 1] },
      }}
      className="fixed inset-x-0 top-0 h-dvh-safe z-[70] bg-[#FAFAFA] dark:bg-[#09090B] flex items-center justify-center px-6 pb-[env(safe-area-inset-bottom)] select-none"
    >
      {onSkip && (
        <button
          type="button"
          onClick={onSkip}
          className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] sm:top-6 sm:right-8 z-[75] min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold text-[#52525B] dark:text-[#D4D4D8] bg-[#FFFFFF]/85 dark:bg-[#141418]/85 border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#E11D48] dark:hover:border-[#FB7185] hover:text-[#E11D48] dark:hover:text-[#FB7185] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
        >
          {lang === 'id' ? 'Lewati' : 'Skip'}
        </button>
      )}

      <div className="flex flex-col items-center text-center">
        {/* Masked Word-by-Word Name Reveal */}
        <div
          aria-hidden="true"
          className="font-serif font-medium text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.08] tracking-[-0.025em] text-[#09090B] dark:text-[#FAFAFA]"
        >
          {nameTokens.map((token, idx) => (
            <span
              key={token.text}
              className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em] mr-[0.22em] last:mr-0"
            >
              <motion.span
                initial={prefersReducedMotion ? { y: 0 } : { y: '100%' }}
                animate={{ y: '0%' }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: '-35%',
                        opacity: 0,
                        transition: { duration: 0.22, ease: [0.76, 0, 0.24, 1] },
                      }
                }
                transition={{
                  duration: 0.42,
                  delay: 0.03 + idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block ${
                  token.accent ? 'italic text-[#E11D48] dark:text-[#FB7185]' : ''
                }`}
              >
                {token.text}
              </motion.span>
            </span>
          ))}
        </div>

        {/* Minimalist Hairline Progress Signature */}
        <div
          aria-hidden="true"
          className="mt-6 relative w-32 sm:w-44 h-[1.5px] bg-[#E4E4E7] dark:bg-[#27272A] overflow-hidden rounded-full"
        >
          <motion.div
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.08 : 0.48,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full w-full origin-left bg-[#09090B] dark:bg-[#FAFAFA] relative"
          >
            <span className="absolute right-0 top-0 bottom-0 w-7 bg-[#E11D48]" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
