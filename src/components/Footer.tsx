import React, { useRef, useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context';
import { InstagramIcon, GithubIcon, BasketballIcon, WhatsAppIcon } from './Icons';

interface FooterProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);
  const timerRef = useRef<number | null>(null);
  const { t } = useApp();
  const email = 'bimonugroho.12jan@gmail.com';
  const whatsappDisplay = '+62 857-9748-6934';
  const whatsappUrl = 'https://wa.me/6285797486934';

  const handleCopy = (value: string, field: 'email' | 'whatsapp') => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopiedField(null), 2500);
  };

  return (
    <footer className="bg-[#0E0F12] dark:bg-[#07080A] text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden transition-colors">
      {/* Background soft glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-white/[0.02] blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
        
        {/* Call-to-action Section inside Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto space-y-6"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white font-display">
            {t('footerCtaTitle')}
          </h2>

          <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed">
            {t('footerCtaDesc')}
          </p>

          <div className="pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onOpenBooking('consultation')}
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-3 rounded-full bg-white text-neutral-900 hover:bg-neutral-100 transition-colors text-xs sm:text-sm font-semibold shadow-lg"
            >
              <span>{t('footerCtaBtn')}</span>
              <span className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Clean Luxury Email & WhatsApp Capsules with Click-to-Copy */}
        <div className="text-center pt-8 border-t border-white/10 flex flex-col items-center gap-4">
          <div className="relative inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-6 sm:px-8 py-3.5 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-white/20 transition-all group">
            <motion.a
              href={`mailto:${email}`}
              whileHover={{ scale: 1.01 }}
              className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-light tracking-tight text-neutral-200 group-hover:text-white transition-colors font-display select-all"
            >
              {email}
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.preventDefault();
                handleCopy(email, 'email');
              }}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 text-neutral-300 hover:text-white flex items-center justify-center transition-all shrink-0 shadow-sm"
              title={t('footerCopyTitle')}
            >
              {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </motion.button>
          </div>

          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 hover:border-emerald-400/50 transition-all">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-emerald-300 hover:text-emerald-200 transition-colors tabular-nums"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{whatsappDisplay}</span>
            </a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.preventDefault();
                handleCopy(whatsappDisplay, 'whatsapp');
              }}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white flex items-center justify-center transition-all shrink-0"
              title={t('footerCopyWaTitle')}
            >
              {copiedField === 'whatsapp' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            {copiedField && (
              <motion.span
                key={copiedField}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-xs text-emerald-400 font-medium"
              >
                {copiedField === 'email' ? t('footerCopyToast') : t('footerCopyWaToast')}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation & Social Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6 border-t border-white/10 text-xs text-neutral-400">
          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#home" className="hover:text-white transition-colors">{t('navHome')}</a>
            <a href="#about" className="hover:text-white transition-colors">{t('navAbout')}</a>
            <a href="#showcase" className="hover:text-white transition-colors">{t('navShowcase')}</a>
            <a href="#journey" className="hover:text-white transition-colors">{t('navJourney')}</a>
            <a href="#works" className="hover:text-white transition-colors">{t('navWorks')}</a>
            <a href="#articles" className="hover:text-white transition-colors">{t('navArticles')}</a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <motion.a
              href="https://play.fiba3x3.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="FIBA 3x3 Athlete Profile - Fauzi Bimo Nugroho"
              title="FIBA 3x3 Official Athlete Profile"
              whileHover={{ scale: 1.15, rotate: 6 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-neutral-300 hover:text-white shadow-sm"
            >
              <BasketballIcon className="w-4 h-4" />
            </motion.a>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${whatsappDisplay}`}
              title={`WhatsApp ${whatsappDisplay}`}
              whileHover={{ scale: 1.15, rotate: 6 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-emerald-500/25 transition-all text-neutral-300 hover:text-emerald-300 shadow-sm"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="https://www.instagram.com/bimonugrahaa?evlk=MWJ5ejNtY3FyenN6Mw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @bimonugraha"
              title="Instagram @bimonugraha"
              whileHover={{ scale: 1.15, rotate: 6 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-neutral-300 hover:text-white shadow-sm"
            >
              <InstagramIcon className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="https://github.com/bimonugrahaa12"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub bimonugrahaa12"
              whileHover={{ scale: 1.15, rotate: -6 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-neutral-300 hover:text-white shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
            </motion.a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 text-center text-[11px] text-neutral-500">
          <p>
            {t('footerCopyright')}
          </p>
          <p className="mt-1 text-neutral-600">
            {t('footerInspiration')}
          </p>
        </div>

      </div>
    </footer>
  );
};
