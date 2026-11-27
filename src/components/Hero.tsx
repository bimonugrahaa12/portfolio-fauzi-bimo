import React from 'react';
import { ArrowDown, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '../context';
import { AnimatedCounter } from './AnimatedCounter';
import { FormattedText } from './FormattedText';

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
    <section id="home" className="relative min-h-[92dvh] flex flex-col justify-between pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Ambient light gradient with subtle breathing motion */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.5, 0.35],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-10 w-[500px] h-[500px] bg-gradient-to-b from-neutral-200/50 dark:from-white/[0.05] via-neutral-100/30 dark:via-neutral-900/10 to-transparent blur-[120px] pointer-events-none rounded-full"
      />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-stone-200/40 dark:from-neutral-800/20 to-transparent blur-[100px] pointer-events-none rounded-full" />

      {/* Main Grid: Left Typography & Counters | Right Portrait Cutout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center flex-grow">
        
        {/* Left Column: Counters & Huge "Hello" Headline */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8 z-10">
          
          {/* Top Metric Counters with stagger & count-up animation */}
          <div className="flex items-center gap-12 sm:gap-16 pt-2">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white font-display transition-colors">
                <AnimatedCounter value={t('heroMetricClients')} duration={2.0} delay={0.12} />
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400 font-medium tracking-wide mt-1">
                {t('heroLabelClients')}
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-white font-display transition-colors">
                <AnimatedCounter value={t('heroMetricProjects')} duration={1.7} delay={0.22} />
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400 font-medium tracking-wide mt-1">
                {t('heroLabelProjects')}
              </div>
            </motion.div>
          </div>

          {/* Huge Editorial Headline: "Hello" with mask reveal */}
          <div className="space-y-4 overflow-hidden">
            <motion.h1
              initial={{ y: 70, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-7xl sm:text-8xl md:text-9xl lg:text-[130px] font-normal tracking-tight text-neutral-900 dark:text-white leading-none select-none font-display cursor-default hover:tracking-normal transition-all duration-500"
            >
              {t('heroGreeting')}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg md:text-xl text-neutral-600 dark:text-neutral-300 font-normal leading-relaxed max-w-xl transition-colors"
            >
              {t('heroBioPrefix')}
              <span className="font-semibold text-neutral-900 dark:text-white">{t('heroBioName')}</span>
              {t('heroBioRole')}
              <FormattedText
                text={t('heroBioCommunity')}
                className="text-neutral-900 dark:text-white font-medium"
              />.
            </motion.p>
          </div>

          {/* Quick Badges & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-2 flex flex-wrap items-center gap-3"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenBooking('consultation')}
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors text-xs sm:text-sm font-semibold shadow-md shadow-black/10 dark:shadow-none"
            >
              <span>{t('heroCtaConsult')}</span>
              <span className="w-7 h-7 rounded-full bg-white/15 dark:bg-black/10 flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 text-white dark:text-neutral-900" />
              </span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenBooking('basketball')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#14151B] border border-neutral-300/80 dark:border-white/10 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-xs sm:text-sm font-medium shadow-xs"
            >
              <span>{t('heroCtaBasket')}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </motion.button>
          </motion.div>
        </div>

        {/* Right Column: Authentic Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[380px] sm:max-w-[430px] lg:max-w-none"
          >
            {/* Ambient card frame with soft floating animation */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-neutral-200/50 dark:from-white/10 via-neutral-100/40 dark:via-white/[0.04] to-transparent p-2 border border-black/[0.04] dark:border-white/[0.08] shadow-sm hover:shadow-2xl transition-all"
            >
              {/* Image Container */}
              <div className="relative rounded-[22px] overflow-hidden bg-neutral-200 dark:bg-neutral-800 aspect-[4/5] flex items-center justify-center shadow-inner group">
                <img
                  src="/images/fauzi-bimo-portrait.jpg"
                  alt="Fauzi Bimo Nugroho — ASN DPMPTSP DKI Jakarta"
                  width={528}
                  height={660}
                  draggable={false}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center contrast-[1.03] saturate-[1.04] group-hover:scale-[1.03] transition-transform duration-700 select-none"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />

                {/* Inset image outline + soft bottom contrast scrim */}
                <div className="absolute inset-0 rounded-[22px] ring-1 ring-inset ring-black/10 dark:ring-white/10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                {/* Floating micro-badge inside image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-[#14151B]/95 backdrop-blur-md rounded-2xl p-3 border border-white/40 dark:border-white/10 shadow-lg flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-neutral-900 dark:text-white">{t('heroLocationTitle')}</div>
                    <div className="text-[10px] text-neutral-500 dark:text-neutral-400">{t('heroLocationSubtitle')}</div>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Subtle decorative dot/element */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center text-neutral-400 text-xs select-none"
            >
              ✦
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator with Animated Bouncing Arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="pt-10 flex items-center justify-between border-t border-black/[0.06] dark:border-white/[0.08] mt-12 text-xs text-neutral-500 dark:text-neutral-400 font-medium transition-colors"
      >
        <motion.a
          href="#about"
          onClick={scrollToAbout}
          whileHover={{ x: 3 }}
          className="inline-flex items-center gap-2 hover:text-neutral-900 dark:hover:text-white transition-colors group cursor-pointer"
        >
          <span>{t('heroScrollDown')}</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-5 h-5 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center group-hover:border-neutral-900 dark:group-hover:border-white transition-colors"
          >
            <ArrowDown className="w-3 h-3 text-neutral-600 dark:text-neutral-300 group-hover:text-neutral-900 dark:group-hover:text-white" />
          </motion.span>
        </motion.a>

        <div className="hidden sm:flex items-center gap-6 text-[11px] text-neutral-400 dark:text-neutral-500">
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
