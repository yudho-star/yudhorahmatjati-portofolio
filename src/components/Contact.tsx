import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import type { PortfolioContent } from '../data/content';
import { DOCUMENT_LINKS, SOCIAL_LINKS } from '../data/media';
import { useMotionPreference } from '../hooks/useMotionPreference';
import { useProgressiveReveal } from '../hooks/useProgressiveReveal';
import { ScrollWordReveal } from './ScrollWordReveal';

interface ContactProps {
  content: PortfolioContent['contact'];
}

export function Contact({ content }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useMotionPreference();
  const { ref, isRevealed } = useProgressiveReveal<HTMLDivElement>({
    threshold: 0.12,
    fallbackMs: 1500,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = content.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const externalSocialLinks = [
    { key: 'github', label: content.githubLabel, url: SOCIAL_LINKS.github },
    { key: 'whatsapp', label: content.whatsappLabel, url: SOCIAL_LINKS.whatsapp },
    { key: 'instagram', label: content.instagramLabel, url: SOCIAL_LINKS.instagram },
    { key: 'linkedin', label: content.linkedinLabel, url: SOCIAL_LINKS.linkedin },
  ].filter((item) => /^https?:\/\//i.test(item.url.trim()));

  return (
    <section
      id="kontak"
      className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#09090B] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Section Number */}
          <div className="lg:col-span-3">
            <div className="font-serif text-5xl sm:text-6xl leading-none text-[#09090B] dark:text-[#FAFAFA] tabular-nums">
              {content.number}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
              <span className="w-4 h-[1.5px] bg-[#E11D48] dark:bg-[#FB7185]" aria-hidden="true" />
              <span>{content.kicker}</span>
            </div>
          </div>

          {/* Contact Card */}
          <div className="lg:col-span-9">
            <ScrollWordReveal
              text={content.title}
              as="h2"
              accentWord={content.accentWord}
              className="font-serif font-medium text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.12] tracking-[-0.015em] text-[#09090B] dark:text-[#FAFAFA]"
            />

            <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#52525B] dark:text-[#D4D4D8] max-w-[65ch]">
              {content.subtitle}
            </p>

            <motion.div
              ref={ref}
              initial={prefersReducedMotion ? { opacity: 0.72 } : { opacity: 0.85, y: 16 }}
              animate={
                isRevealed
                  ? { opacity: 1, y: 0 }
                  : prefersReducedMotion
                    ? { opacity: 0.72 }
                    : { opacity: 0.85, y: 16 }
              }
              transition={{ duration: prefersReducedMotion ? 0.3 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 bg-[#FFFFFF] dark:bg-[#141418] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-5 sm:p-8 shadow-[0_1px_4px_rgba(9,9,11,0.03)] dark:shadow-[0_1px_4px_rgba(0,0,0,0.3)]"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E4E4E7] dark:border-[#27272A]">
                <div className="min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#5B5B63] dark:text-[#A1A1AA]">
                    {content.emailLabel}
                  </div>
                  <a
                    href={`mailto:${content.email}`}
                    aria-label={`${content.sendEmail}: ${content.email}`}
                    className="mt-1.5 inline-block font-serif font-medium text-lg min-[390px]:text-xl sm:text-[26px] tracking-[-0.01em] text-[#09090B] dark:text-[#FAFAFA] hover:text-[#E11D48] dark:hover:text-[#FB7185] transition-colors [overflow-wrap:anywhere] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185]"
                  >
                    {content.email}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <motion.a
                    href={`mailto:${content.email}`}
                    aria-label={`${content.sendEmail}: ${content.email}`}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] dark:text-[#09090B] bg-[#09090B] dark:bg-[#FAFAFA] hover:bg-[#E11D48] dark:hover:bg-[#E11D48] dark:hover:text-[#FFFFFF] active:bg-[#E11D48] rounded-xl transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#141418]"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{content.sendEmail}</span>
                  </motion.a>

                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] bg-[#FAFAFA] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#E11D48] dark:hover:border-[#FB7185] hover:text-[#E11D48] dark:hover:text-[#FB7185] active:border-[#E11D48] active:text-[#E11D48] rounded-xl transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#141418]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="w-4 h-4 text-[#E11D48] dark:text-[#FB7185]"
                          aria-hidden="true"
                        />
                        <span>{content.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>{content.copyEmail}</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>

              {/* External Social Links & Download CV */}
              <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {externalSocialLinks.map((social) => (
                    <motion.a
                      key={social.key}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (${content.newTabHint})`}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#09090B] dark:text-[#FAFAFA] bg-[#F4F4F5] dark:bg-[#1C1C22] hover:bg-[#09090B] dark:hover:bg-[#FAFAFA] hover:text-[#FFFFFF] dark:hover:text-[#09090B] active:bg-[#09090B] active:text-[#FFFFFF] rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </motion.a>
                  ))}
                </div>

                <motion.a
                  href={DOCUMENT_LINKS.cvPdf}
                  download="CV_Yudho_Rahmat_Jati.pdf"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] bg-[#FFFFFF] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#E11D48] dark:hover:border-[#FB7185] hover:text-[#E11D48] dark:hover:text-[#FB7185] active:border-[#E11D48] active:text-[#E11D48] rounded-xl transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] dark:focus-visible:ring-[#FB7185]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{content.downloadCv}</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
