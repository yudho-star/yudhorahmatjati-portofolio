import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import {
  PORTFOLIO_CONTENT,
  type AchievementItem,
  type Language,
  type ProjectItem,
} from './data/content';
import { useMotionPreference } from './hooks/useMotionPreference';
import { LoadingScreen } from './components/LoadingScreen';
import { IntroSequence } from './components/IntroSequence';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { type Theme } from './components/ThemeToggle';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { Experience } from './components/Experience';
import { CertificateModal } from './components/CertificateModal';
import { Education } from './components/Education';
import { Contact } from './components/Contact';

try {
  gsap.registerPlugin(ScrollTrigger);
} catch {
  // Fail safe if GSAP ScrollTrigger fails in restricted WebView environments
}

const THEME_STORAGE_KEY = 'yudho_theme';

export default function App() {
  const prefersReducedMotion = useMotionPreference();
  const [lang, setLang] = useState<Language>('id');
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      if (typeof window === 'undefined') return 'light';
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [isLoading, setIsLoading] = useState(true);
  const [loaderExited, setLoaderExited] = useState(false);
  const [introActive, setIntroActive] = useState(true);
  const [introStartMode, setIntroStartMode] = useState<'normal' | 'skip'>('normal');
  const [fastTransition, setFastTransition] = useState(false);
  const [heroPhotoHandedOver, setHeroPhotoHandedOver] = useState(false);
  const [backdropVisible, setBackdropVisible] = useState(false);
  const [navbarVisible, setNavbarVisible] = useState(false);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [choreographyDone, setChoreographyDone] = useState(false);

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedAchievementId, setSelectedAchievementId] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const heroPhotoRef = useRef<HTMLDivElement | null>(null);
  const isScrollLockedRef = useRef(false);

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleSkipLoader = useCallback(() => {
    setIntroStartMode('skip');
    setFastTransition(true);
    setIsLoading(false);
    setLoaderExited(true);
  }, []);

  const handleBackdropReveal = useCallback(() => {
    setBackdropVisible(true);
  }, []);

  const handleNavbarReveal = useCallback(() => {
    setNavbarVisible(true);
  }, []);

  const handleHeroTextReveal = useCallback(() => {
    setHeroTextVisible(true);
  }, []);

  const handlePhotoHandedOver = useCallback(() => {
    setHeroPhotoHandedOver(true);
  }, []);

  const handleFastModeStart = useCallback(() => {
    setFastTransition(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setHeroPhotoHandedOver(true);
    setBackdropVisible(true);
    setNavbarVisible(true);
    setHeroTextVisible(true);
    setIntroActive(false);
    setChoreographyDone(true);
  }, []);

  // Generous fail-safe timeouts so slow networks or blocked timers can never lock the page
  useEffect(() => {
    const loaderFailSafe = window.setTimeout(() => {
      setIsLoading(false);
    }, 2400);

    const exitFailSafe = window.setTimeout(() => {
      setLoaderExited(true);
    }, 2800);

    const masterFailSafe = window.setTimeout(() => {
      handleIntroComplete();
    }, 6400);

    return () => {
      window.clearTimeout(loaderFailSafe);
      window.clearTimeout(exitFailSafe);
      window.clearTimeout(masterFailSafe);
    };
  }, [handleIntroComplete]);

  useEffect(() => {
    if (isLoading || loaderExited) return;
    const timer = window.setTimeout(() => {
      setLoaderExited(true);
    }, 260);
    return () => window.clearTimeout(timer);
  }, [isLoading, loaderExited]);

  const isIntroActive = introActive;
  const isHeroReady = choreographyDone;

  const content = PORTFOLIO_CONTENT[lang];
  const selectedProject: ProjectItem | null = selectedProjectId
    ? content.projects.items.find((item) => item.id === selectedProjectId) ?? null
    : null;
  const selectedAchievement: AchievementItem | null = selectedAchievementId
    ? content.experience.achievement.items.find((item) => item.id === selectedAchievementId) ??
      null
    : null;

  // Initialize Lenis smooth scroll on desktop fine-pointer devices only; mobile uses native OS inertial scroll
  useEffect(() => {
    if (prefersReducedMotion) return;

    let isFineDesktop = false;
    try {
      isFineDesktop =
        window.innerWidth >= 1024 &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(pointer: fine)').matches;
    } catch {
      isFineDesktop = false;
    }
    if (!isFineDesktop) return;

    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;

    try {
      lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      onTick = (time: number) => {
        try {
          lenis?.raf(time * 1000);
        } catch {
          // Ignore single-frame raf error
        }
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(500, 33);
    } catch {
      lenisRef.current = null;
    }

    try {
      document.fonts?.ready
        .then(() => {
          try {
            ScrollTrigger.refresh();
          } catch {
            // Ignore refresh errors
          }
        })
        .catch(() => {});
    } catch {
      // Ignore Font Loading API issues on older browsers
    }

    return () => {
      try {
        if (onTick) gsap.ticker.remove(onTick);
        lenis?.destroy();
      } catch {
        // Ignore cleanup errors
      }
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Pause CSS marquee, Lenis, and GSAP ticker while browser tab is inactive
  useEffect(() => {
    const handleVisibilityChange = () => {
      const hidden = Boolean(document.hidden);
      document.documentElement.classList.toggle('is-tab-hidden', hidden);

      try {
        if (hidden) {
          gsap.ticker.sleep();
          lenisRef.current?.stop();
        } else {
          gsap.ticker.wake();
          if (
            !isLoading &&
            !introActive &&
            !selectedProjectId &&
            !selectedAchievementId
          ) {
            lenisRef.current?.start();
          }
        }
      } catch {
        // Ignore ticker/lenis visibility sync errors
      }
    };

    handleVisibilityChange();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isLoading, introActive, selectedProjectId, selectedAchievementId]);

  // Sync HTML lang, document title, meta description & refresh ScrollTrigger on language toggle
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'id' ? 'Yudho Rahmat Jati — Portofolio' : 'Yudho Rahmat Jati — Portfolio';

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (metaDesc) {
      metaDesc.content =
        lang === 'id'
          ? 'Yudho Rahmat Jati — Portofolio Digital TJKT. Siswa Teknik Jaringan Komputer dan Telekomunikasi SMK Negeri 2 Kudus: proyek fiber optik, instalasi jaringan, PKL di Loka Net Jaya, keahlian, dan organisasi.'
          : 'Yudho Rahmat Jati — TJKT Digital Portfolio. Computer Network & Telecommunications student at SMK Negeri 2 Kudus: fiber optic projects, networking skills, internship at Loka Net Jaya, and leadership.';
    }

    const timer = window.setTimeout(() => {
      try {
        ScrollTrigger.refresh();
      } catch {
        // Ignore ScrollTrigger errors
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [lang]);

  // Sync Tailwind .dark class + CSS color-scheme on <html>, persist theme choice, and update theme-color meta
  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted browsing modes
    }

    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = isDark ? '#09090B' : '#FAFAFA';
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Pause Lenis and lock body scroll with scrollbar-width compensation (zero layout shift)
  useEffect(() => {
    const lenis = lenisRef.current;
    const locked =
      isLoading ||
      isIntroActive ||
      Boolean(selectedProjectId) ||
      Boolean(selectedAchievementId);

    if (locked && !isScrollLockedRef.current) {
      const scrollbarWidth = Math.max(
        0,
        window.innerWidth - document.documentElement.clientWidth
      );
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
      isScrollLockedRef.current = true;
    } else if (!locked && isScrollLockedRef.current) {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      isScrollLockedRef.current = false;
    }

    try {
      if (lenis) {
        if (locked) {
          lenis.stop();
        } else {
          lenis.start();
        }
      }
    } catch {
      // Ignore Lenis state errors
    }

    if (isHeroReady) {
      const timer = window.setTimeout(() => {
        try {
          ScrollTrigger.refresh();
        } catch {
          // Ignore ScrollTrigger refresh errors
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [isLoading, isIntroActive, isHeroReady, selectedProjectId, selectedAchievementId]);

  const scrollToTarget = (target: string) => {
    if (target === '#beranda') {
      if (lenisRef.current) {
        try {
          lenisRef.current.scrollTo(0);
          return;
        } catch {
          // Fall back to native scroll
        }
      }
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      return;
    }

    const element = document.querySelector<HTMLElement>(target);
    if (!element) return;

    const headerHeight = Math.round(
      document.querySelector('header')?.getBoundingClientRect().height ?? 64
    );

    if (lenisRef.current) {
      try {
        lenisRef.current.scrollTo(element, { offset: -headerHeight });
        return;
      } catch {
        // Fall back to native scroll
      }
    }
    const targetTop = element.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleNavigateModal = (direction: 'prev' | 'next') => {
    if (!selectedProjectId) return;
    const items = content.projects.items;
    const currentIdx = items.findIndex((item) => item.id === selectedProjectId);
    if (currentIdx === -1) return;

    const nextIdx =
      direction === 'next'
        ? (currentIdx + 1) % items.length
        : (currentIdx - 1 + items.length) % items.length;
    setSelectedProjectId(items[nextIdx].id);
  };

  const handleNavigateCertificate = (direction: 'prev' | 'next') => {
    if (!selectedAchievementId) return;
    const items = content.experience.achievement.items;
    const currentIdx = items.findIndex((item) => item.id === selectedAchievementId);
    if (currentIdx === -1) return;

    const nextIdx =
      direction === 'next'
        ? (currentIdx + 1) % items.length
        : (currentIdx - 1 + items.length) % items.length;
    setSelectedAchievementId(items[nextIdx].id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#09090B] text-[#09090B] dark:text-[#FAFAFA] overflow-x-clip-safe transition-colors duration-200">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const mainEl = document.getElementById('main-content');
          if (mainEl) {
            mainEl.focus({ preventScroll: false });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:min-h-[44px] focus:inline-flex focus:items-center focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#09090B] focus:text-[#FFFFFF] dark:focus:bg-[#FAFAFA] dark:focus:text-[#09090B] focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#E11D48] dark:focus:ring-[#FB7185]"
      >
        {lang === 'id' ? 'Lewati ke konten utama' : 'Skip to main content'}
      </a>

      <AnimatePresence onExitComplete={() => setLoaderExited(true)}>
        {isLoading && (
          <LoadingScreen
            lang={lang}
            onComplete={handleLoaderComplete}
            onSkip={handleSkipLoader}
          />
        )}
      </AnimatePresence>

      {isIntroActive && (
        <IntroSequence
          lang={lang}
          started={loaderExited}
          startMode={introStartMode}
          heroPhotoRef={heroPhotoRef}
          onBackdropReveal={handleBackdropReveal}
          onNavbarReveal={handleNavbarReveal}
          onHeroTextReveal={handleHeroTextReveal}
          onPhotoHandedOver={handlePhotoHandedOver}
          onFastModeStart={handleFastModeStart}
          onComplete={handleIntroComplete}
        />
      )}

      <ScrollProgress />
      <Navbar
        nav={content.nav}
        lang={lang}
        theme={theme}
        visible={navbarVisible}
        fastTransition={fastTransition}
        onChangeLang={setLang}
        onToggleTheme={handleToggleTheme}
        onNavigate={scrollToTarget}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero
          content={content.hero}
          ready={isHeroReady}
          photoVisible={heroPhotoHandedOver}
          backdropVisible={backdropVisible}
          heroTextVisible={heroTextVisible}
          fastTransition={fastTransition}
          heroPhotoRef={heroPhotoRef}
          onViewProjects={() => scrollToTarget('#proyek')}
          onScrollDown={() => scrollToTarget('#tentang')}
        />

        {/* Quiet Editorial Competency Ribbon */}
        <div
          aria-hidden="true"
          className="border-y border-[#E4E4E7] dark:border-[#27272A] bg-[#FFFFFF] dark:bg-[#111115] py-4 sm:py-5 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] select-none transition-colors duration-200"
        >
          <div className="max-w-[1200px] mx-auto overflow-hidden marquee-edge-mask">
            <div className="animate-marquee items-center text-xs sm:text-[13px] leading-normal font-medium text-[#5B5B63] dark:text-[#A1A1AA]">
              {[0, 1, 2, 3].map((loop) => (
                <div key={loop} className="flex items-center shrink-0">
                  {[
                    'Fiber Optic',
                    'Network Setup',
                    'MikroTik',
                    'Troubleshooting',
                    'SMK Negeri 2 Kudus',
                    'Loka Net Jaya',
                  ].map((label) => (
                    <span key={`${loop}-${label}`} className="flex items-center whitespace-nowrap">
                      <span className="px-5 text-[#52525B] dark:text-[#D4D4D8]">{label}</span>
                      <span className="text-[#E11D48] dark:text-[#FB7185]">·</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <About content={content.about} />
        <Skills content={content.skills} />
        <Projects
          content={content.projects}
          onSelectProject={(project) => setSelectedProjectId(project.id)}
        />
        <Experience
          content={content.experience}
          onSelectAchievement={(item) => setSelectedAchievementId(item.id)}
        />
        <Education content={content.education} />
        <Contact content={content.contact} />
      </main>

      <footer className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#FFFFFF] dark:bg-[#111115] pb-[env(safe-area-inset-bottom)] transition-colors duration-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5B5B63] dark:text-[#A1A1AA]">
          <p>
            © {new Date().getFullYear()} {content.footer.copyright}
          </p>
          <button
            type="button"
            onClick={() => scrollToTarget('#beranda')}
            className="min-h-[44px] sm:min-h-[32px] inline-flex items-center gap-1.5 font-semibold text-[#09090B] dark:text-[#FAFAFA] hover:text-[#E11D48] dark:hover:text-[#FB7185] active:text-[#E11D48] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185] rounded-sm"
          >
            <span>{content.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        labels={content.projects.labels}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateModal}
      />

      <CertificateModal
        achievement={selectedAchievement}
        labels={{
          modalTitle: content.experience.achievement.certificateModalTitle,
          closeLabel: content.experience.achievement.closeLabel,
          prevLabel: content.experience.achievement.prevLabel,
          nextLabel: content.experience.achievement.nextLabel,
        }}
        onClose={() => setSelectedAchievementId(null)}
        onNavigate={handleNavigateCertificate}
      />
    </div>
  );
}
