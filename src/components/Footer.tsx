import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context';
import { InstagramIcon, GithubIcon, BasketballIcon, XIcon } from './Icons';
import { FormattedText } from './FormattedText';

interface FooterProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const [copied, setCopied] = useState(false);
  const { t } = useApp();
  const email = 'bimonugroho.12jan@gmail.com';

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer
      className="bg-[#0E0F12] dark:bg-[#07080A] text-white pt-16 sm:pt-24 pb-[calc(2.5rem+env(safe-area-inset-bottom))] border-t border-white/5 relative overflow-clip transition-colors"
    >
      {/* Matching subtle architectural grid fading down inside footer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 0%, #000 35%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 0%, #000 35%, transparent 100%)',
        }}
      />

      {/* Static GPU-free soft top radial glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[380px] sm:w-[640px] h-[220px] sm:h-[280px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.12), rgba(255,255,255,0.04) 45%, transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 relative z-10">
        
        {/* Call-to-action Section inside Footer */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-2xl mx-auto space-y-5 sm:space-y-6 parallax-col-down"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white font-display">
            {t('footerCtaTitle')}
          </h2>

          <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed">
            <FormattedText text={t('footerCtaDesc')} />
          </p>

          <div className="pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenBooking('consultation')}
              className="group w-full sm:w-auto min-h-12 inline-flex items-center justify-between sm:justify-center gap-3 pl-6 pr-2.5 py-3 rounded-full bg-white text-neutral-900 hover:bg-neutral-100 transition-colors text-xs sm:text-sm font-semibold shadow-lg cursor-pointer"
            >
              <span>{t('footerCtaBtn')}</span>
              <span className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Clean Luxury Email Capsule with Click-to-Copy (never wraps awkwardly on mobile) */}
        <div className="text-center pt-8 border-t border-white/10 flex flex-col items-center">
          <div className="relative w-full sm:w-auto max-w-full inline-flex items-center justify-between sm:justify-center gap-3 sm:gap-4 px-4 sm:px-8 py-3 sm:py-3.5 rounded-2xl sm:rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-white/20 transition-colors group">
            <motion.a
              href={`mailto:${email}`}
              whileHover={{ scale: 1.01 }}
              className="text-sm min-[380px]:text-base sm:text-2xl md:text-3xl lg:text-4xl font-light tracking-tight text-neutral-200 group-hover:text-white transition-colors font-display select-all truncate min-w-0 py-1"
            >
              {email}
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleCopyEmail}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-neutral-300 hover:text-white flex items-center justify-center transition-colors shrink-0 shadow-sm cursor-pointer"
              aria-label={t('footerCopyTitle')}
              title={t('footerCopyTitle')}
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </motion.button>
          </div>

          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                role="status"
                aria-live="polite"
                className="text-xs text-emerald-400 font-medium mt-3"
              >
                {t('footerCopyToast')}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation & Social Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6 border-t border-white/10 text-xs text-neutral-400">
          {/* Nav links with 44px touch height */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-1">
            <a href="#home" className="min-h-11 px-2 inline-flex items-center hover:text-white transition-colors">{t('navHome')}</a>
            <a href="#about" className="min-h-11 px-2 inline-flex items-center hover:text-white transition-colors">{t('navAbout')}</a>
            <a href="#showcase" className="min-h-11 px-2 inline-flex items-center hover:text-white transition-colors">{t('navShowcase')}</a>
            <a href="#journey" className="min-h-11 px-2 inline-flex items-center hover:text-white transition-colors">{t('navJourney')}</a>
            <a href="#works" className="min-h-11 px-2 inline-flex items-center hover:text-white transition-colors">{t('navWorks')}</a>
            <a href="#articles" className="min-h-11 px-2 inline-flex items-center hover:text-white transition-colors">{t('navArticles')}</a>
          </nav>

          {/* Social icons (44px touch targets) */}
          <div className="flex items-center gap-3">
            <motion.a
              href="https://play.fiba3x3.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="FIBA 3x3 Athlete Profile - Fauzi Bimo Nugroho"
              title="FIBA 3x3 Official Athlete Profile"
              whileHover={{ scale: 1.12, rotate: 6 }}
              whileTap={{ scale: 0.92 }}
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-neutral-300 hover:text-white shadow-sm"
            >
              <BasketballIcon className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="https://x.com/bimonugrahaaaa?s=11&t=LlUKo54CQzrPKC9j6VVSng"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X @bimonugrahaaaa"
              title="X @bimonugrahaaaa"
              whileHover={{ scale: 1.12, rotate: 6 }}
              whileTap={{ scale: 0.92 }}
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-neutral-300 hover:text-white shadow-sm"
            >
              <XIcon className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="https://www.instagram.com/bimonugrahaa?evlk=MWJ5ejNtY3FyenN6Mw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @bimonugraha"
              title="Instagram @bimonugraha"
              whileHover={{ scale: 1.12, rotate: 6 }}
              whileTap={{ scale: 0.92 }}
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-neutral-300 hover:text-white shadow-sm"
            >
              <InstagramIcon className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="https://github.com/bimonugrahaa12"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub bimonugrahaa12"
              whileHover={{ scale: 1.12, rotate: -6 }}
              whileTap={{ scale: 0.92 }}
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-neutral-300 hover:text-white shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
            </motion.a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 text-center text-[11px] text-neutral-500">
          <p>
            <FormattedText text={t('footerCopyright')} />
          </p>
          <p className="mt-1 text-neutral-600">
            {t('footerInspiration')}
          </p>
        </div>

      </div>
    </footer>
  );
};
