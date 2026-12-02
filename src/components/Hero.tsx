import { useEffect, useMemo, useRef, useState, type MouseEvent, type RefObject } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Download,
  GraduationCap,
  MapPin,
  Target,
} from 'lucide-react';
import type { PortfolioContent } from '../data/content';
import { DOCUMENT_LINKS, MEDIA_CONFIG } from '../data/media';
import { HeroNetworkBg } from './HeroNetworkBg';

interface HeroProps {
  content: PortfolioContent['hero'];
  ready?: boolean;
  hidePhotoDuringIntro?: boolean;
  heroPhotoRef?: RefObject<HTMLDivElement | null>;
  onViewProjects: () => void;
  onScrollDown?: () => void;
}

const INFO_ICONS = [GraduationCap, Building2, MapPin, Target] as const;
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function TypedRoles({
  roles,
  ready,
  reducedMotion,
}: {
  roles: [string, string];
  ready: boolean;
  reducedMotion: boolean;
}) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const rolesKey = `${roles[0]}|${roles[1]}`;

  useEffect(() => {
    setRoleIndex(0);
    setCharCount(0);
    setIsDeleting(false);
  }, [rolesKey]);

  useEffect(() => {
    if (reducedMotion || !ready) return;

    const currentRole = roles[roleIndex];

    if (!isDeleting && charCount < currentRole.length) {
      const timer = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, 46);
      return () => window.clearTimeout(timer);
    }

    if (!isDeleting && charCount === currentRole.length) {
      const timer = window.setTimeout(() => {
        setIsDeleting(true);
      }, 2100);
      return () => window.clearTimeout(timer);
    }

    if (isDeleting && charCount > 0) {
      const timer = window.setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, 24);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, ready, reducedMotion, roleIndex, roles]);

  if (reducedMotion) {
    return (
      <p className="mt-4 text-sm sm:text-base font-medium text-[#09090B] dark:text-[#FAFAFA] flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1">
        <span>{roles[0]}</span>
        <span className="text-[#E11D48] dark:text-[#FB7185]" aria-hidden="true">
          ·
        </span>
        <span className="text-[#52525B] dark:text-[#D4D4D8]">{roles[1]}</span>
      </p>
    );
  }

  const displayedText = roles[roleIndex].slice(0, charCount);

  return (
    <div className="mt-4 min-h-[1.75rem] flex items-center justify-center lg:justify-start">
      <span className="sr-only">
        {roles[0]} · {roles[1]}
      </span>
      <p
        aria-hidden="true"
        className="text-sm sm:text-[16px] lg:text-[17px] font-medium text-[#09090B] dark:text-[#F4F4F5] tracking-[-0.005em]"
      >
        <span>{displayedText}</span>
        <span
          className={`inline-block w-[2px] h-[1.05em] bg-[#E11D48] dark:bg-[#FB7185] ml-1 align-middle ${
            reducedMotion ? '' : 'animate-pulse'
          }`}
        />
      </p>
    </div>
  );
}

export function Hero({
  content,
  ready = true,
  hidePhotoDuringIntro = false,
  heroPhotoRef,
  onViewProjects,
  onScrollDown,
}: HeroProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [imgFailed, setImgFailed] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );
  const hadIntroRef = useRef(hidePhotoDuringIntro);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const roles = useMemo<[string, string]>(
    () => [content.roleLeft, content.roleRight],
    [content.roleLeft, content.roleRight]
  );

  // Subtle pointer parallax for center portrait on desktop
  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);
  const parallaxX = useSpring(rawParallaxX, { stiffness: 90, damping: 22, mass: 0.6 });
  const parallaxY = useSpring(rawParallaxY, { stiffness: 90, damping: 22, mass: 0.6 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawParallaxX.set(normX * 16);
    rawParallaxY.set(normY * 12);
  };

  const handleMouseLeave = () => {
    rawParallaxX.set(0);
    rawParallaxY.set(0);
  };

  const handleScrollDownClick = () => {
    if (onScrollDown) {
      onScrollDown();
      return;
    }
    const aboutSection = document.querySelector<HTMLElement>('#tentang');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="beranda"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-[#E4E4E7]/60 dark:border-[#27272A]/80"
    >
      <HeroNetworkBg />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 pt-4 sm:pt-7 lg:pt-8 pb-5 sm:pb-6 lg:pb-7 min-h-[calc(100svh-4rem)] lg:min-h-[calc(100dvh-4rem)] lg:max-h-[1040px] flex flex-col justify-between">
        {/* Balanced 3-Column Desktop Composition / Centered 1-Column Mobile-Tablet Stack */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(310px,395px)_minmax(0,1fr)] gap-5 sm:gap-8 lg:gap-8 xl:gap-12 items-center py-2">
          {/* LEFT COLUMN (Desktop: Col 1 | Mobile/Tablet: Order 2 after photo) */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
              animate={
                ready || prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }
              }
              transition={{ duration: 0.58, delay: 0.14, ease: EASE_OUT }}
            >
              <h1 className="[text-wrap:balance]">
                <span className="block font-sans font-semibold text-lg sm:text-2xl lg:text-[26px] leading-snug tracking-[-0.01em] text-[#E11D48] dark:text-[#FB7185] mb-1.5">
                  {content.greeting}
                </span>

                <span className="block font-serif font-bold text-[clamp(2.15rem,4vw,3.75rem)] leading-[0.98] tracking-[-0.03em] text-[#09090B] dark:text-[#FAFAFA]">
                  <span>{content.namePrefix} </span>
                  <span className="italic text-[#E11D48] dark:text-[#FB7185]">
                    {content.nameAccent}
                  </span>
                  <span> {content.nameSuffix}</span>
                </span>
              </h1>

              {/* Alternating Typewriter Role */}
              <TypedRoles roles={roles} ready={ready} reducedMotion={prefersReducedMotion} />
            </motion.div>

            {/* Primary CTA on Desktop (Download CV) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={
                ready || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
              }
              transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT }}
              className="hidden lg:flex mt-6"
            >
              <a
                href={DOCUMENT_LINKS.heroCvPdf}
                download="CV_Yudho_Rahmat_Jati.pdf"
                className="group min-h-[44px] inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#09090B] hover:bg-[#E11D48] dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#E11D48] dark:hover:text-[#FFFFFF] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-10px_rgba(225,29,72,0.45)] active:translate-y-0 rounded-xl transition-[transform,color,background-color,border-color,box-shadow] duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#09090B]"
              >
                <Download
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                <span>{content.ctaPdf}</span>
              </a>
            </motion.div>
          </div>

          {/* CENTER COLUMN (Desktop: Col 2 Centerpiece | Mobile/Tablet: Order 1 Top Center) */}
          <div className="order-1 lg:order-2 flex justify-center items-end">
            <div
              ref={heroPhotoRef}
              className={`relative w-[210px] min-[390px]:w-[235px] sm:w-[275px] lg:w-[345px] xl:w-[390px] aspect-[840/1140] flex items-center justify-center ${
                hidePhotoDuringIntro ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {/* Watermark Depth Typography Behind Head */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-1 sm:-top-3 inset-x-0 flex flex-col items-center justify-center leading-none"
              >
                <span className="font-serif italic font-bold text-[clamp(4.75rem,9vw,7.5rem)] tracking-[-0.04em] text-[#E11D48]/[0.06] dark:text-[#FB7185]/[0.09]">
                  TKJ
                </span>
                <span className="font-sans font-extrabold text-[clamp(1.65rem,3.4vw,2.75rem)] tracking-[0.26em] text-[#09090B]/[0.04] dark:text-[#FFFFFF]/[0.045] -mt-2">
                  NETWORK
                </span>
              </div>

              {/* Separate Soft Pink-Red Diffused Aura Behind Cutout (Large fade radius, zero box edges) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-16 sm:-inset-24 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.17)_0%,rgba(244,63,94,0.07)_36%,transparent_62%)] dark:bg-[radial-gradient(circle,rgba(225,29,72,0.28)_0%,rgba(244,63,94,0.12)_38%,transparent_64%)]"
              />

              {/* Entrance (1st in sequence) + Mouse Parallax + Slow Float */}
              <motion.div
                style={
                  prefersReducedMotion ? undefined : { x: parallaxX, y: parallaxY }
                }
                className="relative w-full h-full will-change-transform"
              >
                <motion.div
                  initial={
                    prefersReducedMotion || hadIntroRef.current
                      ? false
                      : { opacity: 0, scale: 0.92 }
                  }
                  animate={
                    ready || prefersReducedMotion || hadIntroRef.current
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.92 }
                  }
                  transition={{
                    duration: hadIntroRef.current ? 0.15 : 0.62,
                    delay: 0,
                    ease: EASE_OUT,
                  }}
                  className="relative w-full h-full"
                >
                  <motion.div
                    animate={
                      prefersReducedMotion || !ready || !isTabVisible
                        ? { y: 0 }
                        : { y: [0, -7, 0] }
                    }
                    transition={
                      prefersReducedMotion || !isTabVisible
                        ? { duration: 0.2 }
                        : { duration: 6, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="relative w-full h-full will-change-transform"
                  >
                    {!imgFailed ? (
                      <div
                        style={{
                          filter:
                            'drop-shadow(0 4px 14px rgba(225, 29, 72, 0.24)) drop-shadow(0 0 32px rgba(244, 63, 94, 0.14))',
                        }}
                        className="w-full h-full"
                      >
                        <img
                          src={MEDIA_CONFIG.profilePhoto}
                          alt={content.profileAlt}
                          loading="eager"
                          decoding="async"
                          fetchPriority="high"
                          referrerPolicy="no-referrer"
                          onError={() => setImgFailed(true)}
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
                    ) : (
                      <div
                        role="img"
                        aria-label={content.profileAlt}
                        className="w-full h-full flex items-center justify-center text-sm font-medium text-[#5B5B63] dark:text-[#A1A1AA]"
                      >
                        {content.profileSlotLabel}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* RIGHT COLUMN (Desktop: Col 3 | Mobile/Tablet: Order 3) */}
          <div className="order-3 lg:order-3 text-center lg:text-left">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
              animate={
                ready || prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }
              }
              transition={{ duration: 0.58, delay: 0.24, ease: EASE_OUT }}
              className="max-w-[38ch] mx-auto lg:mx-0"
            >
              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#52525B] dark:text-[#D4D4D8]">
                {content.welcomeParagraph}
              </p>

              <p className="mt-3 text-[14.5px] font-serif italic leading-relaxed text-[#5B5B63] dark:text-[#A1A1AA]">
                {content.motto}
              </p>
            </motion.div>

            {/* Secondary CTA on Desktop (View Projects) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={
                ready || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
              }
              transition={{ duration: 0.5, delay: 0.36, ease: EASE_OUT }}
              className="hidden lg:flex mt-6"
            >
              <button
                type="button"
                onClick={onViewProjects}
                className="group min-h-[44px] inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] bg-[#FFFFFF]/85 dark:bg-[#141418]/85 backdrop-blur-sm border border-[#09090B]/20 dark:border-[#27272A] hover:border-[#E11D48] dark:hover:border-[#FB7185] hover:text-[#E11D48] dark:hover:text-[#FB7185] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgba(9,9,11,0.12)] dark:hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.6)] active:translate-y-0 rounded-xl transition-[transform,color,background-color,border-color,box-shadow] duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#09090B]"
              >
                <span>{content.ctaProjects}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </div>

          {/* COMBINED CENTERED CTA BUTTONS ON MOBILE & TABLET (Order 4 after description) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={ready || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT }}
            className="order-4 flex lg:hidden flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            <a
              href={DOCUMENT_LINKS.heroCvPdf}
              download="CV_Yudho_Rahmat_Jati.pdf"
              className="group min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#09090B] hover:bg-[#E11D48] dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-[#E11D48] dark:hover:text-[#FFFFFF] active:scale-[0.99] rounded-xl transition-[transform,color,background-color,border-color,box-shadow] duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#09090B]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{content.ctaPdf}</span>
            </a>

            <button
              type="button"
              onClick={onViewProjects}
              className="group min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] bg-[#FFFFFF]/90 dark:bg-[#141418]/90 backdrop-blur-sm border border-[#09090B]/20 dark:border-[#27272A] hover:border-[#E11D48] dark:hover:border-[#FB7185] hover:text-[#E11D48] dark:hover:text-[#FB7185] active:scale-[0.99] rounded-xl transition-[transform,color,background-color,border-color,box-shadow] duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#09090B]"
            >
              <span>{content.ctaProjects}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </motion.div>
        </div>

        {/* Bottom Hero Region: Animated Scroll Indicator + Unified Spec Grid */}
        <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
          {/* Small Animated Scroll Indicator */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleScrollDownClick}
              aria-label={content.scrollAriaLabel}
              className="group min-h-[44px] inline-flex flex-col items-center justify-center gap-0.5 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5B5B63] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185] rounded-lg"
            >
              <span>Scroll</span>
              <motion.span
                aria-hidden="true"
                animate={
                  prefersReducedMotion || !isTabVisible ? { y: 0 } : { y: [0, 3.5, 0] }
                }
                transition={
                  prefersReducedMotion || !isTabVisible
                    ? { duration: 0.2 }
                    : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                }
                className="text-[#E11D48] dark:text-[#FB7185] will-change-transform"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </motion.span>
            </button>
          </div>

          {/* Unified Editorial Spec Grid (Class, School, Location, Primary Goal) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={
              ready || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
            }
            transition={{ duration: 0.5, delay: 0.38, ease: EASE_OUT }}
            className="grid grid-cols-2 lg:grid-cols-4 bg-[#FFFFFF]/80 dark:bg-[#121216]/85 backdrop-blur-md border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(9,9,11,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.32)]"
          >
            {content.infoItems.map((item, idx) => {
              const Icon = INFO_ICONS[idx % INFO_ICONS.length];
              const isGoal = idx === content.infoItems.length - 1;
              const dividerClasses =
                idx === 0
                  ? 'border-b lg:border-b-0 border-r border-[#E4E4E7] dark:border-[#27272A]'
                  : idx === 1
                    ? 'border-b lg:border-b-0 lg:border-r border-[#E4E4E7] dark:border-[#27272A]'
                    : idx === 2
                      ? 'border-r border-[#E4E4E7] dark:border-[#27272A]'
                      : '';

              return (
                <div
                  key={item.label}
                  className={`group relative px-3 py-3 sm:px-5 sm:py-4 flex flex-col justify-between gap-2 transition-colors duration-200 hover:bg-[#FAFAFA]/90 dark:hover:bg-[#18181D]/90 ${dividerClasses}`}
                >
                  {/* Precision top accent hairline on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-[#E11D48] dark:bg-[#FB7185] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                  />

                  <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                    <span className="text-[9.5px] min-[390px]:text-[10.5px] font-semibold uppercase tracking-[0.07em] sm:tracking-[0.14em] leading-tight text-[#5B5B63] dark:text-[#A1A1AA]">
                      {item.label}
                    </span>

                    {isGoal ? (
                      <span
                        aria-hidden="true"
                        className="relative flex h-2 w-2 shrink-0"
                      >
                        {!prefersReducedMotion && isTabVisible && (
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E11D48]/50 dark:bg-[#FB7185]/50" />
                        )}
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E11D48] dark:bg-[#FB7185]" />
                      </span>
                    ) : (
                      <Icon
                        className="w-3.5 h-3.5 text-[#A1A1AA] dark:text-[#52525B] group-hover:text-[#E11D48] dark:group-hover:text-[#FB7185] transition-colors duration-200 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div
                    className={`leading-snug tracking-[-0.01em] ${
                      isGoal
                        ? 'font-serif font-medium text-[14px] min-[390px]:text-[15px] sm:text-[16.5px] text-[#09090B] dark:text-[#FAFAFA]'
                        : 'text-[13px] min-[390px]:text-[13.5px] sm:text-[15px] font-semibold text-[#09090B] dark:text-[#FAFAFA]'
                    }`}
                  >
                    {item.value}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
