import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Language, PortfolioContent } from '../data/content';
import { useMotionPreference } from '../hooks/useMotionPreference';
import { LangToggle } from './LangToggle';
import { ThemeToggle, type Theme } from './ThemeToggle';

interface NavbarProps {
  nav: PortfolioContent['nav'];
  lang: Language;
  theme: Theme;
  visible?: boolean;
  fastTransition?: boolean;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onNavigate: (target: string) => void;
}

export function Navbar({
  nav,
  lang,
  theme,
  visible = true,
  fastTransition = false,
  onChangeLang,
  onToggleTheme,
  onNavigate,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [entranceSettled, setEntranceSettled] = useState(visible);
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useMotionPreference();

  useEffect(() => {
    if (!visible) {
      setEntranceSettled(false);
      return;
    }
    const duration = prefersReducedMotion ? 410 : fastTransition ? 260 : 520;
    const timer = window.setTimeout(() => {
      setEntranceSettled(true);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion, fastTransition]);

  const links = [
    { label: nav.about, target: '#tentang' },
    { label: nav.skills, target: '#keahlian' },
    { label: nav.projects, target: '#proyek' },
    { label: nav.experience, target: '#pengalaman' },
    { label: nav.education, target: '#pendidikan' },
    { label: nav.contact, target: '#kontak' },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  const entranceDurationMs = prefersReducedMotion ? 400 : fastTransition ? 240 : 500;
  const headerStyle: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible || prefersReducedMotion ? 'translate3d(0, 0, 0)' : 'translate3d(0, -8px, 0)',
    pointerEvents: visible ? 'auto' : 'none',
    transitionProperty: 'opacity, transform, background-color, border-color',
    transitionDuration: entranceSettled ? '200ms' : `${entranceDurationMs}ms`,
    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
    willChange: visible && !entranceSettled ? 'transform, opacity' : 'auto',
  };

  return (
    <header
      ref={headerRef}
      style={headerStyle}
      className="sticky top-0 z-40 bg-[#FAFAFA]/92 dark:bg-[#09090B]/92 backdrop-safe-blur backdrop-safe-nav border-b border-[#E4E4E7] dark:border-[#27272A]"
    >
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-1.5 min-[360px]:gap-2 md:gap-3 lg:gap-8">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#beranda');
          }}
          className="font-serif font-medium text-[12.5px] min-[360px]:text-[14.5px] min-[390px]:text-[16px] sm:text-[18px] lg:text-[20px] tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA] whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
        >
          Yudho Rahmat Jati
        </a>

        <nav
          aria-label={lang === 'id' ? 'Navigasi utama' : 'Primary navigation'}
          className="hidden md:flex items-center md:gap-3 lg:gap-6 text-xs lg:text-[13px] font-medium text-[#52525B] dark:text-[#A1A1AA]"
        >
          {links.map((item) => (
            <a
              key={item.target}
              href={item.target}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.target);
              }}
              className="relative py-2 hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-1 after:w-full after:h-[1.5px] after:bg-[#E11D48] dark:after:bg-[#FB7185] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 min-[360px]:gap-1.5 sm:gap-2 shrink-0">
          <ThemeToggle theme={theme} lang={lang} onToggle={onToggleTheme} />
          <LangToggle lang={lang} onChange={onChangeLang} />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen
                ? lang === 'id'
                  ? 'Tutup menu navigasi'
                  : 'Close navigation menu'
                : lang === 'id'
                  ? 'Buka menu navigasi'
                  : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-[#09090B] dark:text-[#FAFAFA] hover:bg-[#F4F4F5] dark:hover:bg-[#18181D] active:bg-[#E4E4E7]/60 dark:active:bg-[#27272A]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Overlay + Tap-Outside Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
              className="md:hidden fixed inset-x-0 top-16 bottom-0 z-30 bg-[#09090B]/20 dark:bg-black/60 backdrop-safe-blur-sm"
            />

            <motion.div
              id="mobile-nav-drawer"
              key="mobile-nav-panel"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden absolute inset-x-0 top-full z-40 max-h-drawer-safe overflow-y-auto overscroll-contain border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#FFFFFF] dark:bg-[#111115] px-4 py-3 rounded-b-2xl shadow-[0_12px_28px_rgba(9,9,11,0.08)] dark:shadow-[0_16px_36px_rgba(0,0,0,0.45)]"
            >
              <nav
                aria-label={lang === 'id' ? 'Navigasi seluler' : 'Mobile navigation'}
                className="flex flex-col gap-1"
              >
                {links.map((item) => (
                  <a
                    key={item.target}
                    href={item.target}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.target);
                    }}
                    className="min-h-[44px] px-3 flex items-center text-base font-medium text-[#09090B] dark:text-[#FAFAFA] hover:text-[#E11D48] dark:hover:text-[#FB7185] active:bg-[#F4F4F5] dark:active:bg-[#18181D] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
