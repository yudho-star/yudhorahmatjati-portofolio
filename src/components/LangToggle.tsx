import { motion } from 'motion/react';
import type { Language } from '../data/content';
import { useMotionPreference } from '../hooks/useMotionPreference';

interface LangToggleProps {
  lang: Language;
  onChange: (lang: Language) => void;
}

export function LangToggle({ lang, onChange }: LangToggleProps) {
  const prefersReducedMotion = useMotionPreference();

  return (
    <div
      role="group"
      aria-label={lang === 'id' ? 'Pilih bahasa' : 'Select language'}
      className="inline-flex items-center p-0.5 rounded-lg bg-[#F4F4F5] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] shrink-0"
    >
      {(['id', 'en'] as const).map((code) => {
        const active = lang === code;
        return (
          <motion.button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            aria-label={code === 'id' ? 'Bahasa Indonesia' : 'English'}
            aria-pressed={active}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            className={`min-w-[44px] min-h-[44px] md:min-w-[36px] md:min-h-[34px] px-2.5 md:px-2 py-1 text-xs font-semibold uppercase tracking-wide rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185] ${
              active
                ? 'bg-[#09090B] text-[#FFFFFF] dark:bg-[#FAFAFA] dark:text-[#09090B]'
                : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] active:bg-[#E4E4E7]/50 dark:active:bg-[#27272A]/60'
            }`}
          >
            {code.toUpperCase()}
          </motion.button>
        );
      })}
    </div>
  );
}
