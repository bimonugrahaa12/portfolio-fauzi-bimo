import React, { useRef } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '../context';
import { useSectionParallax } from '../lib/useParallax';

interface ConsultationBannerProps {
  onOpenBooking: () => void;
}

export const ConsultationBanner: React.FC<ConsultationBannerProps> = ({ onOpenBooking }) => {
  const { t } = useApp();
  const shouldReduceMotion = useReducedMotion();
  const bannerRef = useRef<HTMLDivElement>(null);

  const { y: skylineY } = useSectionParallax(bannerRef, [-36, 36]);
  const { y: glowY } = useSectionParallax(bannerRef, [28, -28]);

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        ref={bannerRef}
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-3xl sm:rounded-[32px] overflow-hidden bg-[#111215] dark:bg-[#121318] text-white p-6 sm:p-10 lg:p-14 border border-white/10 dark:border-white/[0.08] shadow-2xl group transition-colors"
      >
        {/* Subtle breathing ambient light graphic with counter-parallax */}
        <motion.div
          style={{ y: glowY }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1, 1.12, 1],
                  opacity: [0.12, 0.2, 0.12],
                }
          }
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[250px] sm:h-[350px] bg-gradient-to-bl from-white/15 via-neutral-700/20 to-transparent blur-3xl pointer-events-none z-[1]"
        />
        
        {/* Local South Jakarta financial & civic district skyline with smooth scroll parallax */}
        <motion.div
          aria-hidden="true"
          style={{ y: skylineY }}
          className="absolute -inset-y-10 inset-x-0 pointer-events-none select-none"
        >
          <img
            src="/images/consultation-jakarta-bg.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="w-full h-full object-cover object-right opacity-45 dark:opacity-40 scale-105 group-hover:scale-110 transition-transform duration-1000"
          />
        </motion.div>

        {/* Directional dark scrim ensuring legible white typography on the left */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111215] via-[#111215]/90 to-[#111215]/35 dark:from-[#121318] dark:via-[#121318]/90 dark:to-[#121318]/40 pointer-events-none"
        />

        <div className="relative z-10 max-w-2xl space-y-5 sm:space-y-6">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-neutral-200 max-w-full backdrop-blur-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{t('bannerTag')}</span>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-tight font-display">
            {t('bannerTitle')}
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
            {t('bannerDesc')}
          </p>

          {/* Action Button with spring physics */}
          <div className="pt-1 sm:pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenBooking}
              className="group w-full sm:w-auto min-h-12 inline-flex items-center justify-between sm:justify-center gap-3 pl-5 pr-2.5 py-3 rounded-full bg-white text-neutral-900 hover:bg-neutral-100 transition-colors text-xs sm:text-sm font-semibold shadow-lg cursor-pointer"
            >
              <span>{t('bannerBtn')}</span>
              <span className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
