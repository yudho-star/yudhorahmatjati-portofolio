import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import type { Language } from '../data/content';
import { useMotionPreference } from '../hooks/useMotionPreference';

export type Theme = 'light' | 'dark';

interface ThemeToggleProps {
  theme: Theme;
  lang: Language;
  onToggle: () => void;
}

export function ThemeToggle({ theme, lang, onToggle }: ThemeToggleProps) {
  const prefersReducedMotion = useMotionPreference();
  const isDark = theme === 'dark';

  const label =
    lang === 'id'
      ? isDark
        ? 'Aktifkan mode terang'
        : 'Aktifkan mode gelap'
      : isDark
        ? 'Switch to light mode'
        : 'Switch to dark mode';

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
      className="inline-flex items-center justify-center w-11 h-11 md:w-9 md:h-9 rounded-lg bg-[#F4F4F5] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] text-[#09090B] dark:text-[#FAFAFA] hover:border-[#E11D48] dark:hover:border-[#FB7185] hover:text-[#E11D48] dark:hover:text-[#FB7185] transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
    >
      {isDark ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </motion.button>
  );
}
