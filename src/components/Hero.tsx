import React from 'react';
import { ArrowDown, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '../context';
import { AnimatedCounter } from './AnimatedCounter';
import { FormattedText } from './FormattedText';
import { ParallaxMedia } from './Parallax';

interface HeroProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const { t } = useApp();
  const shouldReduceMotion = useReducedMotion();

  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('about');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100dvh-0.5rem)] lg:min-h-[90dvh] flex flex-col justify-between pt-[calc(5.25rem+env(safe-area-inset-top))] sm:pt-[calc(6.5rem+env(safe-area-inset-top))] lg:pt-24 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-clip"
    >
      {/* Zero-cost CSS radial ambient tints (replaces heavy animated blur filters) */}
      <div
        aria-hidden="true"
        className="absolute -top-10 -right-10 w-[340px] sm:w-[540px] h-[340px] sm:h-[540px] bg-[radial-gradient(circle,rgba(212,212,216,0.38)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none rounded-full"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 -left-12 w-[280px] sm:w-[440px] h-[280px] sm:h-[440px] bg-[radial-gradient(circle,rgba(214,211,209,0.35)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none rounded-full"
      />

      {/* Main Grid: Left Typography & Counters | Right Portrait Cutout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center flex-grow">
        
        {/* Left Column: Counters & Huge "Hello" Headline */}
        <div className="lg:col-span-7 parallax-hero-left flex flex-col justify-center space-y-6 sm:space-y-8 z-10">
          
          {/* Top Metric Counters with stagger & count-up animation */}
          <div className="flex flex-wrap items-center gap-8 sm:gap-14 pt-1">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white font-display transition-colors tabular-nums">
                <AnimatedCounter value={t('heroMetricClients')} duration={1.15} delay={0.08} />
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400 font-medium tracking-wide mt-1">
                {t('heroLabelClients')}
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white font-display transition-colors tabular-nums">
                <AnimatedCounter value={t('heroMetricProjects')} duration={1.0} delay={0.14} />
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400 font-medium tracking-wide mt-1">
                {t('heroLabelProjects')}
              </div>
            </motion.div>
          </div>

          {/* Editorial Entity-First Headline: "Fauzi Bimo Nugroho" as primary H1 */}
          <div className="space-y-3 sm:space-y-4">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400"
            >
              {t('heroGreeting')}
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { y: 32, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.5rem,7.8vw,4.75rem)] font-medium tracking-tight text-neutral-900 dark:text-white leading-[1.03] font-display transition-colors"
            >
              {t('heroBioName')}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-[15px] sm:text-lg md:text-xl text-neutral-600 dark:text-neutral-300 font-normal leading-relaxed max-w-xl transition-colors"
            >
              {t('heroBioRole')}
              <FormattedText
                text={t('heroBioCommunity')}
                className="text-neutral-900 dark:text-white font-medium"
              />.
            </motion.p>
          </div>

          {/* Quick Badges & Actions (44px+ touch targets, full-width on mobile) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenBooking('consultation')}
              className="group w-full sm:w-auto min-h-12 inline-flex items-center justify-between sm:justify-center gap-3 pl-5 pr-2.5 py-2.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors text-xs sm:text-sm font-semibold shadow-md shadow-black/10 dark:shadow-none cursor-pointer"
            >
              <span>{t('heroCtaConsult')}</span>
              <span className="w-7 h-7 rounded-full bg-white/15 dark:bg-black/10 flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 text-white dark:text-neutral-900" />
              </span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenBooking('basketball')}
              className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-white dark:bg-[#14151B] border border-neutral-300/80 dark:border-white/10 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-xs sm:text-sm font-medium shadow-xs cursor-pointer"
            >
              <span>{t('heroCtaBasket')}</span>
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                {!shouldReduceMotion && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Right Column: Authentic Portrait with multi-plane CSS compositor depth */}
        <div className="lg:col-span-5 parallax-hero-right flex justify-center lg:justify-end z-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[360px] sm:max-w-[410px] lg:max-w-[440px]"
          >
            {/* Card frame */}
            <div className="relative rounded-3xl overflow-clip bg-gradient-to-b from-neutral-200/50 dark:from-white/10 via-neutral-100/40 dark:via-white/[0.04] to-transparent p-2 border border-black/[0.04] dark:border-white/[0.08] shadow-sm sm:hover:shadow-2xl transition-shadow duration-300">
              {/* Image Container */}
              <div className="relative rounded-[22px] overflow-clip bg-neutral-200 dark:bg-neutral-800 aspect-[4/5] flex items-center justify-center shadow-inner group">
                <ParallaxMedia>
                  <img
                    src="/images/fauzi-bimo-portrait.jpg"
                    alt="Fauzi Bimo Nugroho — ASN DPMPTSP DKI Jakarta"
                    width={528}
                    height={660}
                    draggable={false}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-[50%_20%] contrast-[1.03] saturate-[1.04] sm:group-hover:scale-[1.03] transition-transform duration-700 select-none"
                    loading="eager"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </ParallaxMedia>

                {/* Inset image outline + soft bottom contrast scrim */}
                <div className="absolute inset-0 rounded-[22px] ring-1 ring-inset ring-black/10 dark:ring-white/10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                {/* Floating micro-badge inside image (solid opacity avoids backdrop-blur mobile scroll jank) */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-white/95 dark:bg-[#14151B]/95 rounded-2xl p-2.5 sm:p-3 border border-black/[0.06] dark:border-white/10 shadow-lg flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-neutral-900 dark:text-white truncate">{t('heroLocationTitle')}</div>
                    <div className="text-[10px] sm:text-[11px] text-neutral-500 dark:text-neutral-400 truncate">{t('heroLocationSubtitle')}</div>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator with Animated Bouncing Arrow */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="pt-5 sm:pt-7 flex items-center justify-between border-t border-black/[0.06] dark:border-white/[0.08] mt-6 sm:mt-8 text-xs text-neutral-500 dark:text-neutral-400 font-medium transition-colors"
      >
        <motion.a
          href="#about"
          onClick={scrollToAbout}
          whileHover={{ x: 3 }}
          className="inline-flex items-center gap-2 min-h-11 py-2 pr-2 hover:text-neutral-900 dark:hover:text-white transition-colors group cursor-pointer"
        >
          <span>{t('heroScrollDown')}</span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-6 h-6 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center group-hover:border-neutral-900 dark:group-hover:border-white transition-colors"
          >
            <ArrowDown className="w-3 h-3 text-neutral-600 dark:text-neutral-300 group-hover:text-neutral-900 dark:group-hover:text-white" />
          </motion.span>
        </motion.a>

        <div className="hidden md:flex items-center gap-6 text-[11px] text-neutral-400 dark:text-neutral-500">
          <span>{t('heroPill1')}</span>
          <span>•</span>
          <span>{t('heroPill2')}</span>
          <span>•</span>
          <span>{t('heroPill3')}</span>
        </div>
      </motion.div>
    </section>
  );
};
