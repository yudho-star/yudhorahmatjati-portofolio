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

gsap.registerPlugin(ScrollTrigger);

const INTRO_STORAGE_KEY = 'yudho_intro_v5_seen';
const THEME_STORAGE_KEY = 'yudho_theme';

export default function App() {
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
  const [introPending, setIntroPending] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined') return false;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedAchievementId, setSelectedAchievementId] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const heroPhotoRef = useRef<HTMLDivElement | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
    setIntroPending(false);
  }, []);

  const handleSkipAll = useCallback(() => {
    setIsLoading(false);
    setLoaderExited(true);
    handleIntroComplete();
  }, [handleIntroComplete]);

  const isIntroActive = introPending;
  const isHeroReady = !isLoading && loaderExited && !introPending;

  const content = PORTFOLIO_CONTENT[lang];
  const selectedProject: ProjectItem | null = selectedProjectId
    ? content.projects.items.find((item) => item.id === selectedProjectId) ?? null
    : null;
  const selectedAchievement: AchievementItem | null = selectedAchievementId
    ? content.experience.achievement.items.find((item) => item.id === selectedAchievementId) ??
      null
    : null;

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause CSS marquee, Lenis, and GSAP ticker while browser tab is inactive
  useEffect(() => {
    const handleVisibilityChange = () => {
      const hidden = document.hidden;
      document.documentElement.classList.toggle('is-tab-hidden', hidden);

      if (hidden) {
        gsap.ticker.sleep();
        lenisRef.current?.stop();
      } else {
        gsap.ticker.wake();
        if (
          !isLoading &&
          !introPending &&
          !selectedProjectId &&
          !selectedAchievementId
        ) {
          lenisRef.current?.start();
        }
      }
    };

    handleVisibilityChange();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isLoading, introPending, selectedProjectId, selectedAchievementId]);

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
      ScrollTrigger.refresh();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [lang]);

  // Sync Tailwind .dark class on <html>, persist theme choice, and update mobile theme-color meta
  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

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

  // Pause Lenis and lock body scroll while loader, intro, or any modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    const locked =
      isLoading ||
      isIntroActive ||
      Boolean(selectedProjectId) ||
      Boolean(selectedAchievementId);

    document.body.style.overflow = locked ? 'hidden' : '';

    if (lenis) {
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }

    if (isHeroReady) {
      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 80);
      return () => window.clearTimeout(timer);
    }
  }, [isLoading, isIntroActive, isHeroReady, selectedProjectId, selectedAchievementId]);

  const scrollToTarget = (target: string) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (target === '#beranda') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      return;
    }

    const element = document.querySelector<HTMLElement>(target);
    if (!element) return;

    const headerHeight = Math.round(
      document.querySelector('header')?.getBoundingClientRect().height ?? 64
    );

    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, { offset: -headerHeight });
    } else {
      const targetTop = element.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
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
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#09090B] text-[#09090B] dark:text-[#FAFAFA] overflow-x-clip transition-colors duration-200">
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
            onSkip={handleSkipAll}
          />
        )}
      </AnimatePresence>

      {isIntroActive && (
        <IntroSequence
          lang={lang}
          started={loaderExited}
          heroPhotoRef={heroPhotoRef}
          onComplete={handleIntroComplete}
        />
      )}

      <ScrollProgress />
      <Navbar
        nav={content.nav}
        lang={lang}
        theme={theme}
        onChangeLang={setLang}
        onToggleTheme={handleToggleTheme}
        onNavigate={scrollToTarget}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero
          content={content.hero}
          ready={isHeroReady}
          hidePhotoDuringIntro={isLoading || isIntroActive}
          heroPhotoRef={heroPhotoRef}
          onViewProjects={() => scrollToTarget('#proyek')}
          onScrollDown={() => scrollToTarget('#tentang')}
        />

        {/* Quiet Editorial Competency Ribbon */}
        <div
          aria-hidden="true"
          className="border-y border-[#E4E4E7] dark:border-[#27272A] bg-[#FFFFFF] dark:bg-[#111115] py-4 sm:py-5 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] select-none transition-colors duration-200"
        >
          <div className="max-w-[1200px] mx-auto overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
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
