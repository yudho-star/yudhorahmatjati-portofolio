import { useEffect, useRef, useState } from 'react';
import { useMotionPreference } from '../hooks/useMotionPreference';

interface HeroPortraitBackdropProps {
  ready?: boolean;
  pulseKey?: number;
  paused?: boolean;
  fastTransition?: boolean;
}

export function HeroPortraitBackdrop({
  ready = true,
  pulseKey = 0,
  paused = false,
  fastTransition = false,
}: HeroPortraitBackdropProps) {
  const prefersReducedMotion = useMotionPreference();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );
  const [isInViewport, setIsInViewport] = useState(true);
  const [entranceSettled, setEntranceSettled] = useState(ready);

  useEffect(() => {
    if (!ready) {
      setEntranceSettled(false);
      return;
    }
    const duration = prefersReducedMotion ? 400 : fastTransition ? 340 : 820;
    const timer = window.setTimeout(() => {
      setEntranceSettled(true);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [ready, prefersReducedMotion, fastTransition]);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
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
        { threshold: 0.05 }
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

  const isAnimating = ready && !paused && isTabVisible && isInViewport;
  const isPaused = !isAnimating;
  const revealDurationMs = prefersReducedMotion ? 400 : fastTransition ? 320 : 800;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none hero-layer-contain absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 w-[134%] sm:w-[144%] aspect-square max-w-none z-0 ${
        isPaused ? 'hero-backdrop-paused' : 'hero-backdrop-active'
      }`}
    >
      <div
        style={{
          opacity: ready ? 1 : 0,
          transform: ready || prefersReducedMotion ? 'scale(1)' : 'scale(0.95)',
          transitionProperty: 'opacity, transform',
          transitionDuration: `${revealDurationMs}ms`,
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: ready && !entranceSettled ? 'transform, opacity' : 'auto',
        }}
        className="relative w-full h-full"
      >
        {/* 1. Static Radial-Masked Fine Dot Grid (1px radius, 16px spacing) */}
        <div className="hero-dot-grid absolute inset-[6%] rounded-full" />

      {/* 2. Breathing Accent Glow (Scale 0.95->1.05, Opacity 0.6->1, 6s ease-in-out) */}
      <div className="hero-glow-breathe absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.16)_0%,rgba(244,63,94,0.06)_42%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(251,113,133,0.13)_0%,rgba(225,29,72,0.06)_42%,transparent_70%)]" />

      {/* Synced +20% Glow Pulse Layer Triggered On Photo Slice Transition */}
      {pulseKey > 0 && !prefersReducedMotion && (
        <div
          key={`glow-pulse-${pulseKey}`}
          className="hero-pulse-fade absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.2)_0%,rgba(244,63,94,0.08)_44%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(251,113,133,0.18)_0%,rgba(225,29,72,0.08)_44%,transparent_70%)]"
        />
      )}

      {/* 3 & 4. Concentric Rings + Fiber-Optic Orbital Light Arcs (Kept alive softly even under reduced motion) */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute inset-0 w-full h-full overflow-visible"
      >
        {/* Outer Static Ring (1px, 12% light / 16% dark) */}
        <circle
          cx="200"
          cy="200"
          r="176"
          strokeWidth="1"
          className="stroke-[#E11D48]/[0.12] dark:stroke-[#FB7185]/[0.16]"
        />

        {/* Inner Static Ring (1px, 10% light / 13% dark) */}
        <circle
          cx="200"
          cy="200"
          r="130"
          strokeWidth="1"
          className="stroke-[#E11D48]/[0.1] dark:stroke-[#FB7185]/[0.13]"
        />

        {/* Outer Orbital Arc (~8% circumference = 88.5 of 1105.8, 24s CW / slower 56s in battery saver) */}
        <g className="hero-orbit-cw">
          <circle
            cx="200"
            cy="200"
            r="176"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeDasharray="88.5 1020"
            className="stroke-[#E11D48]/60 dark:stroke-[#FB7185]/65"
          />
          <circle
            cx="354.21"
            cy="284.82"
            r="6"
            className="fill-[#E11D48]/20 dark:fill-[#FB7185]/25"
          />
          <circle
            cx="354.21"
            cy="284.82"
            r="3"
            className="fill-[#E11D48] dark:fill-[#FB7185]"
          />

          {pulseKey > 0 && !prefersReducedMotion && (
            <g key={`outer-pulse-${pulseKey}`} className="hero-pulse-fade">
              <circle
                cx="200"
                cy="200"
                r="176"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="88.5 1020"
                className="stroke-[#FB7185]/70 dark:stroke-[#FDA4AF]/75"
              />
              <circle
                cx="354.21"
                cy="284.82"
                r="8"
                className="fill-[#FB7185]/35 dark:fill-[#FDA4AF]/40"
              />
            </g>
          )}
        </g>

        {/* Inner Orbital Arc (~8% circumference = 65.35 of 816.8, 36s CCW / slower 84s in battery saver) */}
        <g className="hero-orbit-ccw">
          <circle
            cx="200"
            cy="200"
            r="130"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="65.35 760"
            className="stroke-[#E11D48]/35 dark:stroke-[#FB7185]/40"
          />

          {pulseKey > 0 && !prefersReducedMotion && (
            <circle
              key={`inner-pulse-${pulseKey}`}
              cx="200"
              cy="200"
              r="130"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="65.35 760"
              className="hero-pulse-fade stroke-[#FB7185]/55 dark:stroke-[#FDA4AF]/60"
            />
          )}
        </g>
      </svg>
      </div>
    </div>
  );
}
