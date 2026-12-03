import { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  accent: boolean;
}

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  rose: boolean;
}

interface HeroNetworkBgProps {
  paused?: boolean;
}

export function HeroNetworkBg({ paused = false }: HeroNetworkBgProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  const syncLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    pausedRef.current = paused;
    syncLoopRef.current?.();
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    let motionQuery: MediaQueryList | null = null;
    let prefersReducedMotion = false;
    try {
      if (typeof window.matchMedia === 'function') {
        motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        prefersReducedMotion = motionQuery.matches;
      }
    } catch {
      prefersReducedMotion = false;
    }

    let isDark = document.documentElement.classList.contains('dark');
    let isTabVisible = !document.hidden;
    let isInViewport = true;
    let isScrolling = false;
    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];
    let particles: AmbientParticle[] = [];
    let rafId = 0;
    let lastFrameTime = 0;
    let scrollResumeTimer = 0;

    const createNodes = (w: number, h: number): NodePoint[] => {
      const count = w < 640 ? 12 : 22;
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: idx % 4 === 0 ? 2.1 : 1.5,
        accent: idx % 4 === 0,
      }));
    };

    const createParticles = (w: number, h: number): AmbientParticle[] => {
      const count = w < 640 ? 7 : 14;
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -(0.12 + Math.random() * 0.18),
        radius: 1.4 + (idx % 3) * 0.85,
        alpha: 0.14 + (idx % 4) * 0.05,
        rose: idx % 2 === 0,
      }));
    };

    const resize = () => {
      try {
        const parent = canvas.parentElement;
        if (!parent || !ctx) return;
        const rect = parent.getBoundingClientRect();
        const maxDpr = rect.width < 768 ? 1.25 : 1.5;
        const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        nodes = createNodes(width, height);
        particles = createParticles(width, height);
      } catch {
        // Ignore resize failure
      }
    };

    const drawFrame = (stepScale: number) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 640 ? 115 : 145;
      const maxDistSq = maxDist * maxDist;

      if (stepScale > 0) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx * stepScale;
          n.y += n.vy * stepScale;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }

      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxDist) * (isDark ? 0.22 : 0.14);
            ctx.strokeStyle =
              a.accent || b.accent
                ? `rgba(${isDark ? '251, 113, 133' : '225, 29, 72'}, ${alpha.toFixed(2)})`
                : isDark
                  ? `rgba(244, 244, 245, ${(alpha * 0.55).toFixed(2)})`
                  : `rgba(9, 9, 11, ${(alpha * 0.75).toFixed(2)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = n.accent
          ? isDark
            ? 'rgba(251, 113, 133, 0.52)'
            : 'rgba(225, 29, 72, 0.34)'
          : isDark
            ? 'rgba(244, 244, 245, 0.28)'
            : 'rgba(9, 9, 11, 0.18)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (stepScale > 0) {
          p.x += p.vx * stepScale;
          p.y += p.vy * stepScale;

          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }

        const pAlpha = isDark ? Math.min(0.45, p.alpha * 1.65) : p.alpha;
        ctx.fillStyle = p.rose
          ? `rgba(${isDark ? '251, 113, 133' : '244, 63, 94'}, ${pAlpha.toFixed(2)})`
          : isDark
            ? `rgba(228, 228, 231, ${(pAlpha * 0.65).toFixed(2)})`
            : `rgba(113, 113, 122, ${(pAlpha * 0.65).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastFrameTime = 0;
    };

    const tick = (now: number) => {
      if (prefersReducedMotion || !isTabVisible || !isInViewport || isScrolling || pausedRef.current) {
        rafId = 0;
        lastFrameTime = 0;
        return;
      }

      const targetInterval = width < 768 ? 28 : 16;
      if (lastFrameTime === 0) {
        lastFrameTime = now;
      }

      const elapsed = now - lastFrameTime;
      if (elapsed >= targetInterval) {
        const stepScale = Math.min(2.5, elapsed / 16.67);
        lastFrameTime = now;
        drawFrame(stepScale);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoopState = () => {
      if (prefersReducedMotion || !isTabVisible || !isInViewport || isScrolling || pausedRef.current) {
        stopLoop();
        if (prefersReducedMotion) drawFrame(0);
        return;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    syncLoopRef.current = syncLoopState;

    try {
      resize();
      drawFrame(0);
      syncLoopState();
    } catch {
      // Fail safe without crashing rest of app
    }

    const handleScrollPause = () => {
      if (!isInViewport || prefersReducedMotion) return;
      isScrolling = true;
      stopLoop();
      if (scrollResumeTimer) window.clearTimeout(scrollResumeTimer);
      scrollResumeTimer = window.setTimeout(() => {
        isScrolling = false;
        syncLoopState();
      }, 120);
    };
    window.addEventListener('scroll', handleScrollPause, { passive: true });

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoopState();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      syncLoopState();
    };
    try {
      if (motionQuery) {
        if (typeof motionQuery.addEventListener === 'function') {
          motionQuery.addEventListener('change', handleMotionChange);
        } else if (typeof motionQuery.addListener === 'function') {
          motionQuery.addListener(handleMotionChange);
        }
      }
    } catch {
      // Ignore listener errors
    }

    let themeObserver: MutationObserver | null = null;
    try {
      if (typeof MutationObserver !== 'undefined') {
        themeObserver = new MutationObserver(() => {
          isDark = document.documentElement.classList.contains('dark');
          if (!rafId) {
            drawFrame(0);
          }
        });
        themeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['class'],
        });
      }
    } catch {
      // Ignore MutationObserver errors
    }

    let resizeObserver: ResizeObserver | null = null;
    const handleWindowResize = () => {
      resize();
      if (!rafId) {
        drawFrame(0);
      }
    };
    try {
      if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
        resizeObserver = new ResizeObserver(handleWindowResize);
        resizeObserver.observe(canvas.parentElement);
      } else {
        window.addEventListener('resize', handleWindowResize);
      }
    } catch {
      window.addEventListener('resize', handleWindowResize);
    }

    let viewportObserver: IntersectionObserver | null = null;
    try {
      if (typeof IntersectionObserver !== 'undefined' && canvas.parentElement) {
        viewportObserver = new IntersectionObserver(
          (entries) => {
            isInViewport = entries[0]?.isIntersecting ?? true;
            syncLoopState();
          },
          { threshold: 0.01 }
        );
        viewportObserver.observe(canvas.parentElement);
      }
    } catch {
      isInViewport = true;
    }

    return () => {
      syncLoopRef.current = null;
      stopLoop();
      if (scrollResumeTimer) window.clearTimeout(scrollResumeTimer);
      window.removeEventListener('scroll', handleScrollPause);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleWindowResize);
      try {
        if (motionQuery) {
          if (typeof motionQuery.removeEventListener === 'function') {
            motionQuery.removeEventListener('change', handleMotionChange);
          } else if (typeof motionQuery.removeListener === 'function') {
            motionQuery.removeListener(handleMotionChange);
          }
        }
        resizeObserver?.disconnect();
        viewportObserver?.disconnect();
        themeObserver?.disconnect();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden hero-layer-contain"
    >
      {/* Subtle Editorial Gradient (Light: White-Pink | Dark: Obsidian-Crimson Glow) */}
      <div className="absolute inset-0 bg-[linear-gradient(155deg,#FFFFFF_0%,#FFF5F7_52%,#FAFAFA_100%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_40%,rgba(225,29,72,0.16)_0%,rgba(24,24,27,0.45)_48%,transparent_80%),linear-gradient(160deg,#09090B_0%,#0F0F15_55%,#09090B_100%)] transition-colors duration-300" />

      {/* Thin Architectural Grid Pattern (Light & Dark variants) */}
      <div
        className="absolute inset-0 opacity-60 dark:hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(9, 9, 11, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(9, 9, 11, 0.03) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          maskImage: 'radial-gradient(ellipse 90% 85% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 85% at 50% 45%, black 35%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          maskImage: 'radial-gradient(ellipse 90% 85% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 85% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Slowly Moving Network Nodes & Links */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
