import React from 'react';
import { ArrowUpRight, TrendingUp, ShieldCheck, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context';
import { FormattedText } from './FormattedText';
import { AnimatedCounter } from './AnimatedCounter';
import { ParallaxLayer, ParallaxMedia } from './Parallax';

interface AboutMeProps {
  onOpenBooking: (type?: 'consultation' | 'basketball') => void;
}

export const AboutMe: React.FC<AboutMeProps> = ({ onOpenBooking }) => {
  const { t } = useApp();

  return (
    <section id="about" className="py-14 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] overflow-x-clip transition-colors">
      {/* Section Grid: Left Narrative + Arrow | Right Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Heading & Narrative with scroll depth on desktop */}
        <ParallaxLayer offset={-18} desktopOnly className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 sm:space-y-6"
          >
          <div className="space-y-2.5 sm:space-y-3">
            <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-neutral-500">
              {t('aboutBadge')}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-neutral-900 dark:text-white font-display transition-colors">
              {t('aboutTitle')}
            </h2>
          </div>

          <p className="text-[15px] sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed transition-colors">
            {t('aboutP1')}
          </p>

          <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed transition-colors">
            <FormattedText text={t('aboutP2')} />
          </p>

          {/* Curved Hand-Drawn Arrow with animated SVG path */}
          <div className="hidden lg:flex items-center gap-4 pt-6 text-neutral-400 dark:text-neutral-500">
            <svg
              className="w-24 h-12 text-neutral-300 dark:text-neutral-700 transition-colors"
              viewBox="0 0 100 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <motion.path
                d="M10,10 Q50,45 85,25"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                strokeDasharray="4 4"
              />
              <motion.polyline
                points="75,20 85,25 80,35"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.3 }}
              />
            </svg>
            <span className="text-xs font-medium italic text-neutral-400 dark:text-neutral-500">
              {t('aboutArrowLabel')}
            </span>
          </div>

          <div className="pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenBooking('consultation')}
              className="group w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors text-xs sm:text-sm font-medium shadow-md shadow-black/10 dark:shadow-none cursor-pointer"
            >
              <span>{t('aboutCta')}</span>
              <ArrowUpRight className="w-4 h-4 text-white dark:text-neutral-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
            </motion.button>
          </div>
          </motion.div>
        </ParallaxLayer>

        {/* Right Column: Bento Cards with opposing desktop parallax */}
        <ParallaxLayer offset={16} desktopOnly className="lg:col-span-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          
          {/* Card 1: 120% Client Satisfaction & Efficiency Metric */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4, scale: 1.01 }}
            className="bg-white dark:bg-[#14151B] rounded-3xl p-5 sm:p-7 border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] dark:shadow-none flex flex-col justify-between hover:shadow-xl dark:hover:shadow-[0_4px_30px_rgba(0,0,0,0.4)] transition-shadow duration-300 group cursor-default"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">
              <motion.div
                whileHover={{ rotate: 15 }}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-800 dark:text-neutral-200 shrink-0"
              >
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.div>
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
                {t('aboutSurveyBadge')}
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl font-light tracking-tight text-neutral-900 dark:text-white font-display transition-colors tabular-nums">
                <AnimatedCounter value={t('aboutMetric120')} duration={1.15} delay={0.1} />
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-medium leading-snug">
                {t('aboutMetricDesc')}
              </p>
            </div>
          </motion.div>

          {/* Card 2: Mini Portrait Cutout Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5, scale: 1.01 }}
            className="bg-neutral-100 dark:bg-[#181A22] rounded-3xl p-5 border border-black/[0.05] dark:border-white/[0.08] flex flex-col items-center justify-center text-center overflow-hidden relative group cursor-default hover:shadow-xl transition-all"
          >
            <div className="relative w-28 h-28 rounded-2xl overflow-hidden bg-neutral-300 dark:bg-neutral-700 mb-3 shadow-md ring-1 ring-inset ring-black/10 dark:ring-white/10">
              <ParallaxMedia distance={8} scale={1.1}>
                <img
                  src="/images/fauzi-bimo-avatar.jpg"
                  alt="Fauzi Bimo Nugroho — UP PMPTSP Kelurahan Bintaro"
                  width={360}
                  height={360}
                  draggable={false}
                  loading="lazy"
                  className="w-full h-full object-cover object-center contrast-[1.03] saturate-[1.04] group-hover:scale-105 transition-transform duration-700 select-none"
                />
              </ParallaxMedia>
            </div>
            <div className="text-xs font-semibold text-neutral-900 dark:text-white">Fauzi Bimo Nugroho</div>
            <div className="text-[11px] text-neutral-500 dark:text-neutral-400">{t('aboutPhotoRole')}</div>
          </motion.div>

          {/* Card 3: Experience Bullet 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3 }}
            className="bg-white dark:bg-[#14151B] rounded-3xl p-6 border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] dark:shadow-none flex items-start gap-4 sm:col-span-2 hover:shadow-lg transition-all"
          >
            <div className="w-9 h-9 rounded-full bg-[#111111] dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-neutral-900 dark:text-white">
                {t('aboutExp1Title')}
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {t('aboutExp1Desc')}
              </p>
            </div>
          </motion.div>

          {/* Card 4: Experience Bullet 2 (Basketball Community) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3 }}
            className="bg-white dark:bg-[#14151B] rounded-3xl p-6 border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] dark:shadow-none flex items-start gap-4 sm:col-span-2 hover:shadow-lg transition-all"
          >
            <div className="w-9 h-9 rounded-full bg-[#111111] dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-neutral-900 dark:text-white">
                <FormattedText text={t('aboutExp2Title')} />
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                <FormattedText text={t('aboutExp2Desc')} />
              </p>
            </div>
          </motion.div>

          </div>
        </ParallaxLayer>
      </div>
    </section>
  );
};
