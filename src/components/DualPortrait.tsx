import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type RefObject,
} from 'react';
import { motion } from 'motion/react';
import { useMotionPreference } from '../hooks/useMotionPreference';

export type PortraitMode = 'real' | 'anime';

interface DualPortraitProps {
  realSrc: string;
  animeSrc: string;
  realAlt: string;
  animeAlt: string;
  slotLabel: string;
  toggleAriaLabel?: string;
  ready?: boolean;
  enableAutoCycle?: boolean;
  interactive?: boolean;
  initialMode?: PortraitMode;
  frameRef?: RefObject<HTMLDivElement | null>;
  frameClassName?: string;
  onModeChange?: (mode: PortraitMode) => void;
  onTransitionStart?: () => void;
}

interface TransitionState {
  id: number;
  from: PortraitMode;
  to: PortraitMode;
}

interface ShardSpec {
  id: number;
  left: string;
  top: string;
  width: number;
  height: number;
  clipPath: string;
  dx: number;
  dy: number;
  rotateStart: number;
  rotateEnd: number;
  delay: number;
  bright: boolean;
}

const TRANSITION_DURATION_MS = 900;
const TRANSITION_DURATION_S = 0.9;
const REDUCED_TRANSITION_MS = 450;
const INITIAL_AUTO_DELAY_MS = 1500;
const AUTO_INTERVAL_MS = 5000;
const HOVER_RESUME_DELAY_MS = 2000;
const SLICE_EASE = [0.22, 1, 0.36, 1] as const;

const PORTRAIT_IMG_GLOW_STYLE: CSSProperties = {
  filter: 'drop-shadow(0 6px 14px rgba(225, 29, 72, 0.2))',
  maskImage:
    'linear-gradient(to bottom, black 58%, rgba(0, 0, 0, 0.85) 76%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, black 58%, rgba(0, 0, 0, 0.85) 76%, transparent 100%)',
};

const PORTRAIT_MASK_STYLE: CSSProperties = {
  maskImage:
    'linear-gradient(to bottom, black 58%, rgba(0, 0, 0, 0.85) 76%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, black 58%, rgba(0, 0, 0, 0.85) 76%, transparent 100%)',
};

const FULL_CLIP = 'polygon(0% 0%, 208% 0%, 0% 208%)';

// 8 delicate shards peeling off gently along the top-left -> bottom-right cut
const SHARD_SPECS: readonly ShardSpec[] = [
  {
    id: 1,
    left: '26%',
    top: '20%',
    width: 10,
    height: 8,
    clipPath: 'polygon(0% 100%, 55% 0%, 100% 78%)',
    dx: -18,
    dy: -12,
    rotateStart: -10,
    rotateEnd: -34,
    delay: 0.1,
    bright: true,
  },
  {
    id: 2,
    left: '38%',
    top: '28%',
    width: 13,
    height: 3.5,
    clipPath: 'polygon(0% 0%, 100% 25%, 88% 100%, 10% 80%)',
    dx: 16,
    dy: -14,
    rotateStart: -30,
    rotateEnd: 6,
    delay: 0.17,
    bright: false,
  },
  {
    id: 3,
    left: '34%',
    top: '44%',
    width: 8.5,
    height: 10,
    clipPath: 'polygon(15% 0%, 100% 42%, 0% 100%)',
    dx: -20,
    dy: 12,
    rotateStart: 6,
    rotateEnd: -24,
    delay: 0.24,
    bright: true,
  },
  {
    id: 4,
    left: '52%',
    top: '36%',
    width: 11,
    height: 7.5,
    clipPath: 'polygon(0% 20%, 100% 0%, 65% 100%)',
    dx: 20,
    dy: -10,
    rotateStart: 12,
    rotateEnd: 42,
    delay: 0.3,
    bright: false,
  },
  {
    id: 5,
    left: '48%',
    top: '52%',
    width: 14,
    height: 3,
    clipPath: 'polygon(0% 0%, 100% 0%, 92% 100%, 4% 100%)',
    dx: 18,
    dy: 14,
    rotateStart: -44,
    rotateEnd: -16,
    delay: 0.36,
    bright: true,
  },
  {
    id: 6,
    left: '62%',
    top: '48%',
    width: 9,
    height: 9,
    clipPath: 'polygon(50% 0%, 100% 100%, 0% 72%)',
    dx: 17,
    dy: 11,
    rotateStart: -12,
    rotateEnd: 24,
    delay: 0.42,
    bright: false,
  },
  {
    id: 7,
    left: '58%',
    top: '64%',
    width: 12,
    height: 3.5,
    clipPath: 'polygon(0% 35%, 100% 0%, 90% 100%, 8% 100%)',
    dx: -16,
    dy: 18,
    rotateStart: 22,
    rotateEnd: 50,
    delay: 0.49,
    bright: true,
  },
  {
    id: 8,
    left: '74%',
    top: '66%',
    width: 8.5,
    height: 8.5,
    clipPath: 'polygon(0% 0%, 100% 38%, 28% 100%)',
    dx: 16,
    dy: 19,
    rotateStart: 0,
    rotateEnd: 34,
    delay: 0.56,
    bright: false,
  },
];

export function DualPortrait({
  realSrc,
  animeSrc,
  realAlt,
  animeAlt,
  slotLabel,
  toggleAriaLabel = 'Switch profile photo between Real and Anime',
  ready = true,
  enableAutoCycle = true,
  interactive = true,
  initialMode = 'real',
  frameRef,
  frameClassName = '',
  onModeChange,
  onTransitionStart,
}: DualPortraitProps) {
  const prefersReducedMotion = useMotionPreference();
  const supportsClipPath = useMemo(() => {
    try {
      if (typeof CSS === 'undefined' || typeof CSS.supports !== 'function') return true;
      return (
        CSS.supports('clip-path', 'polygon(0% 0%, 100% 0%, 0% 100%)') ||
        CSS.supports('-webkit-clip-path', 'polygon(0% 0%, 100% 0%, 0% 100%)')
      );
    } catch {
      return false;
    }
  }, []);
  const useSimpleCrossfade = prefersReducedMotion || !supportsClipPath;
  const internalFrameRef = useRef<HTMLDivElement | null>(null);

  const setCombinedFrameRef = useCallback(
    (node: HTMLDivElement | null) => {
      internalFrameRef.current = node;
      if (frameRef) {
        frameRef.current = node;
      }
    },
    [frameRef]
  );

  const [activeMode, setActiveMode] = useState<PortraitMode>(initialMode);
  const [transition, setTransition] = useState<TransitionState | null>(null);
  const [imagesReady, setImagesReady] = useState(false);
  const [failedModes, setFailedModes] = useState<Record<PortraitMode, boolean>>({
    real: false,
    anime: false,
  });
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );
  const [isInViewport, setIsInViewport] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const activeModeRef = useRef<PortraitMode>(initialMode);
  const isTransitioningRef = useRef(false);
  const transitionIdRef = useRef(0);
  const transitionTimerRef = useRef<number | null>(null);
  const autoTimerRef = useRef<number | null>(null);
  const nextAutoDelayRef = useRef<number>(INITIAL_AUTO_DELAY_MS);
  const hasStartedFirstAutoRef = useRef(false);
  const hoverOriginModeRef = useRef<PortraitMode | null>(null);

  const isTransitioning = transition !== null;

  // Preload & decode both portraits before enabling transitions so swapping never flickers
  useEffect(() => {
    let cancelled = false;

    const preloadImage = (src: string) =>
      new Promise<void>((resolve) => {
        if (!src) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.src = src;

        const finish = () => resolve();
        if (img.complete) {
          if (typeof img.decode === 'function') {
            img.decode().then(finish).catch(finish);
          } else {
            finish();
          }
          return;
        }
        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(finish).catch(finish);
          } else {
            finish();
          }
        };
        img.onerror = finish;
      });

    let preloadTimer = 0;
    const safetyResolve = new Promise<void>((resolve) => {
      preloadTimer = window.setTimeout(resolve, 1200);
    });

    Promise.race([
      Promise.all([preloadImage(realSrc), preloadImage(animeSrc)]),
      safetyResolve,
    ]).then(() => {
      if (!cancelled) {
        setImagesReady(true);
      }
    });

    return () => {
      cancelled = true;
      window.clearTimeout(preloadTimer);
    };
  }, [realSrc, animeSrc]);

  // Pause auto-cycle when browser tab is inactive
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Pause auto-cycle when portrait leaves viewport
  useEffect(() => {
    const node = internalFrameRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInViewport(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          setIsInViewport(entries[0]?.isIntersecting ?? true);
        },
        { threshold: 0.1 }
      );
      observer.observe(node);
    } catch {
      setIsInViewport(true);
    }
    return () => {
      try {
        observer?.disconnect();
      } catch {
        // Ignore observer disconnect errors
      }
    };
  }, []);

  const clearAutoTimer = useCallback(() => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  const clearTransitionTimer = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearAutoTimer();
      clearTransitionTimer();
    };
  }, [clearAutoTimer, clearTransitionTimer]);

  const startTransition = useCallback(
    (targetMode?: PortraitMode) => {
      if (!imagesReady) return;
      if (isTransitioningRef.current) return;

      const current = activeModeRef.current;
      const next: PortraitMode = targetMode ?? (current === 'real' ? 'anime' : 'real');
      if (next === current) return;

      isTransitioningRef.current = true;
      transitionIdRef.current += 1;
      const id = transitionIdRef.current;

      activeModeRef.current = next;
      setActiveMode(next);
      setTransition({ id, from: current, to: next });
      onModeChange?.(next);
      onTransitionStart?.();

      const duration = useSimpleCrossfade ? REDUCED_TRANSITION_MS : TRANSITION_DURATION_MS;
      clearTransitionTimer();
      transitionTimerRef.current = window.setTimeout(() => {
        isTransitioningRef.current = false;
        setTransition(null);
      }, duration);
    },
    [clearTransitionTimer, imagesReady, onModeChange, onTransitionStart, useSimpleCrossfade]
  );

  // Automatic A <-> B cycle with 1.5s post-intro initial delay, 5s period, and 2s hover-leave cooldown
  useEffect(() => {
    clearAutoTimer();

    if (
      !enableAutoCycle ||
      !ready ||
      !imagesReady ||
      !isTabVisible ||
      !isInViewport ||
      isHovered ||
      isTransitioning
    ) {
      return;
    }

    const delay = hasStartedFirstAutoRef.current
      ? nextAutoDelayRef.current
      : INITIAL_AUTO_DELAY_MS;

    autoTimerRef.current = window.setTimeout(() => {
      hasStartedFirstAutoRef.current = true;
      nextAutoDelayRef.current = AUTO_INTERVAL_MS;
      startTransition();
    }, delay);

    return clearAutoTimer;
  }, [
    clearAutoTimer,
    enableAutoCycle,
    ready,
    imagesReady,
    isTabVisible,
    isInViewport,
    isHovered,
    isTransitioning,
    activeMode,
    startTransition,
  ]);

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive || e.pointerType !== 'mouse') return;
    setIsHovered(true);
    clearAutoTimer();

    if (!isTransitioningRef.current) {
      hoverOriginModeRef.current = activeModeRef.current;
      startTransition();
    }
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive || e.pointerType !== 'mouse') return;
    setIsHovered(false);
    nextAutoDelayRef.current = HOVER_RESUME_DELAY_MS;
    hasStartedFirstAutoRef.current = true;

    const returnMode = hoverOriginModeRef.current;
    hoverOriginModeRef.current = null;

    if (returnMode && returnMode !== activeModeRef.current && !isTransitioningRef.current) {
      startTransition(returnMode);
    }
  };

  const handleManualToggle = (targetMode?: PortraitMode) => {
    if (!interactive || isTransitioningRef.current) return;
    hasStartedFirstAutoRef.current = true;
    nextAutoDelayRef.current = AUTO_INTERVAL_MS;
    hoverOriginModeRef.current = null;
    startTransition(targetMode);
  };

  const getSrc = (m: PortraitMode) => (m === 'real' ? realSrc : animeSrc);
  const getAlt = (m: PortraitMode) => (m === 'real' ? realAlt : animeAlt);

  const renderPortraitImg = (
    m: PortraitMode,
    hiddenForScreenReader: boolean,
    withGlow = true
  ) => {
    if (failedModes[m]) {
      return (
        <div
          role={hiddenForScreenReader ? undefined : 'img'}
          aria-hidden={hiddenForScreenReader || undefined}
          aria-label={hiddenForScreenReader ? undefined : getAlt(m)}
          className="w-full h-full flex items-center justify-center text-sm font-medium text-[#5B5B63] dark:text-[#A1A1AA]"
        >
          {slotLabel}
        </div>
      );
    }

    return (
      <img
        src={getSrc(m)}
        alt={hiddenForScreenReader ? '' : getAlt(m)}
        aria-hidden={hiddenForScreenReader || undefined}
        width={m === 'real' ? 780 : 840}
        height={m === 'real' ? 1059 : 1140}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        referrerPolicy="no-referrer"
        draggable={false}
        onError={() =>
          setFailedModes((prev) => ({
            ...prev,
            [m]: true,
          }))
        }
        style={withGlow ? PORTRAIT_IMG_GLOW_STYLE : PORTRAIT_MASK_STYLE}
        className="w-full h-full object-contain object-bottom select-none"
      />
    );
  };

  const renderPersistentLayer = (m: PortraitMode) => {
    const isIncoming = transition?.to === m;
    const isOutgoing = transition?.from === m;
    const isActiveIdle = !transition && activeMode === m;
    const isHidden = !isIncoming && !isOutgoing && !isActiveIdle;

    let initialProp:
      | false
      | { opacity: number; scale?: number; clipPath?: string } = false;
    let animateProp: { opacity: number | number[]; scale: number; clipPath?: string } = useSimpleCrossfade
      ? {
          opacity: isActiveIdle ? 1 : 0,
          scale: 1,
        }
      : {
          opacity: isActiveIdle ? 1 : 0,
          scale: 1,
          clipPath: FULL_CLIP,
        };
    let transitionProp: Record<string, unknown> = { duration: 0 };

    if (transition) {
      if (useSimpleCrossfade) {
        if (isIncoming) {
          initialProp = { opacity: 0, scale: 1 };
          animateProp = { opacity: 1, scale: 1 };
          transitionProp = { duration: 0.45, ease: 'easeInOut' };
        } else if (isOutgoing) {
          initialProp = { opacity: 1, scale: 1 };
          animateProp = { opacity: 0, scale: 1 };
          transitionProp = { duration: 0.45, ease: 'easeInOut' };
        }
      } else if (isIncoming) {
        initialProp = {
          opacity: 0.82,
          scale: 1.03,
          clipPath: 'polygon(0% 0%, -8% 0%, 0% -8%)',
        };
        animateProp = {
          opacity: 1,
          scale: 1,
          clipPath: FULL_CLIP,
        };
        transitionProp = { duration: TRANSITION_DURATION_S, ease: SLICE_EASE };
      } else if (isOutgoing) {
        initialProp = {
          opacity: 1,
          scale: 1,
          clipPath: 'polygon(100% 100%, -108% 100%, 100% -108%)',
        };
        animateProp = {
          opacity: [1, 0.88, 0],
          scale: 1.035,
          clipPath: 'polygon(100% 100%, 108% 100%, 100% 108%)',
        };
        transitionProp = {
          duration: TRANSITION_DURATION_S,
          ease: SLICE_EASE,
          opacity: { duration: TRANSITION_DURATION_S, times: [0, 0.55, 1] },
        };
      }
    }

    return (
      <motion.div
        key={`${m}-${isIncoming ? `in-${transition?.id}` : isOutgoing ? `out-${transition?.id}` : 'idle'}`}
        initial={initialProp}
        animate={animateProp}
        transition={transitionProp}
        style={{
          zIndex: isIncoming ? 3 : isOutgoing ? 2 : isActiveIdle ? 2 : 1,
          willChange: isTransitioning
            ? useSimpleCrossfade
              ? 'opacity'
              : 'transform, opacity, clip-path'
            : 'auto',
          pointerEvents: isHidden ? 'none' : undefined,
        }}
        className="absolute inset-0"
      >
        {renderPortraitImg(m, m !== activeMode)}
      </motion.div>
    );
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Stacked Portrait Frame (Exact aspect-[840/1140], object-contain object-bottom) */}
      <div
        ref={setCombinedFrameRef}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onClick={interactive ? () => handleManualToggle() : undefined}
        onKeyDown={
          interactive
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleManualToggle();
                }
              }
            : undefined
        }
        aria-label={interactive ? toggleAriaLabel : undefined}
        className={`relative aspect-[840/1140] overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185] ${
          interactive ? 'cursor-pointer' : ''
        } ${frameClassName}`}
      >
        {/* Lightweight static radial ambient halo behind cutout (replaces expensive double blur filter) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.14)_0%,rgba(244,63,94,0.05)_48%,transparent_72%)]"
        />

        {renderPersistentLayer('real')}
        {renderPersistentLayer('anime')}

        {/* Brief RGB Glitch + Laser Slice Beam + Shards (Active Non-Reduced Slice Transition Only) */}
        {transition && !useSimpleCrossfade && (
          <>
            {/* Brief ~150ms RGB Chromatic Glitch (pure GPU transform + opacity, zero filter pass) */}
            <motion.div
              key={`glitch-r-${transition.id}`}
              aria-hidden="true"
              initial={{ opacity: 0, x: 2.5, y: -1 }}
              animate={{ opacity: [0, 0.24, 0.14, 0] }}
              transition={{ duration: 0.15, delay: 0.3, ease: 'easeInOut' }}
              style={{
                zIndex: 4,
                willChange: 'transform, opacity',
              }}
              className="pointer-events-none absolute inset-0"
            >
              {renderPortraitImg(transition.to, true, false)}
            </motion.div>

            <motion.div
              key={`glitch-c-${transition.id}`}
              aria-hidden="true"
              initial={{ opacity: 0, x: -2.5, y: 1 }}
              animate={{ opacity: [0, 0.2, 0.12, 0] }}
              transition={{ duration: 0.15, delay: 0.32, ease: 'easeInOut' }}
              style={{
                zIndex: 4,
                willChange: 'transform, opacity',
              }}
              className="pointer-events-none absolute inset-0"
            >
              {renderPortraitImg(transition.to, true, false)}
            </motion.div>

            {/* Silk Crimson-Pink Diagonal Light Edge + Soft Scan-Line Veil */}
            <div
              aria-hidden="true"
              style={{ ...PORTRAIT_MASK_STYLE, zIndex: 5 }}
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <motion.div
                key={`beam-${transition.id}`}
                initial={{ x: '-54%', y: '-54%', opacity: 0 }}
                animate={{
                  x: ['-54%', '54%'],
                  y: ['-54%', '54%'],
                  opacity: [0, 0.9, 0.9, 0],
                }}
                transition={{
                  duration: TRANSITION_DURATION_S,
                  ease: SLICE_EASE,
                  opacity: { duration: TRANSITION_DURATION_S, times: [0, 0.12, 0.85, 1] },
                }}
                style={{ willChange: 'transform, opacity' }}
                className="absolute inset-0"
              >
                <div
                  style={{
                    transform: 'translate(-50%, -50%) rotate(-53.61deg)',
                  }}
                  className="absolute left-1/2 top-1/2 w-[220%] flex flex-col items-center"
                >
                  <div
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(to bottom, rgba(251, 113, 133, 0.16) 0px, rgba(251, 113, 133, 0.16) 1px, transparent 1px, transparent 3px)',
                    }}
                    className="w-full h-5 bg-gradient-to-t from-[#E11D48]/18 via-[#FB7185]/8 to-transparent"
                  />
                  <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#FFE4E6]/90 to-transparent shadow-[0_0_10px_1.5px_rgba(244,63,94,0.65),0_0_24px_4px_rgba(225,29,72,0.38)]" />
                  <div className="w-full h-3 bg-gradient-to-b from-[#FB7185]/14 to-transparent" />
                </div>
              </motion.div>
            </div>

            {/* 8 Gentle Shards drifting slowly from the diagonal light edge */}
            <div
              aria-hidden="true"
              style={{ zIndex: 6 }}
              className="pointer-events-none absolute inset-0 overflow-visible"
            >
              {SHARD_SPECS.map((shard) => (
                <motion.span
                  key={`${transition.id}-${shard.id}`}
                  initial={{
                    x: 0,
                    y: 0,
                    rotate: shard.rotateStart,
                    scale: 0.65,
                    opacity: 0,
                  }}
                  animate={{
                    x: shard.dx,
                    y: shard.dy,
                    rotate: shard.rotateEnd,
                    scale: [0.65, 1, 0.4],
                    opacity: [0, 0.78, 0.52, 0],
                  }}
                  transition={{
                    duration: 0.58,
                    delay: shard.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    left: shard.left,
                    top: shard.top,
                    width: `${shard.width}px`,
                    height: `${shard.height}px`,
                    clipPath: shard.clipPath,
                    willChange: 'transform, opacity',
                  }}
                  className={`absolute block ${
                    shard.bright
                      ? 'bg-[#FDA4AF]/90 shadow-[0_0_6px_rgba(251,113,133,0.65)]'
                      : 'bg-[#E11D48]/85 shadow-[0_0_6px_rgba(225,29,72,0.55)]'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
