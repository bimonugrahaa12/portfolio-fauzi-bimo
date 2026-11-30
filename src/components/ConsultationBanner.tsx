import React from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '../context';

interface ConsultationBannerProps {
  onOpenBooking: () => void;
}

export const ConsultationBanner: React.FC<ConsultationBannerProps> = ({ onOpenBooking }) => {
  const { t } = useApp();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-3xl sm:rounded-[32px] overflow-clip bg-[#111215] dark:bg-[#121318] text-white p-6 sm:p-10 lg:p-14 border border-white/10 dark:border-white/[0.08] shadow-2xl group transition-colors"
      >
        {/* Static GPU-free radial ambient light graphic */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-[320px] sm:w-[540px] h-[260px] sm:h-[380px] pointer-events-none z-[1]"
          style={{
            background:
              'radial-gradient(circle at 80% 15%, rgba(255,255,255,0.12), rgba(64,64,64,0.1) 42%, transparent 72%)',
          }}
        />

        {/* Local South Jakarta financial & civic district skyline with pure-CSS compositor scroll parallax */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none overflow-clip"
        >
          <img
            src="/images/consultation-jakarta-bg.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="w-full h-[126%] -top-[13%] relative object-cover object-right opacity-50 dark:opacity-45 parallax-banner-track"
          />
        </div>

        {/* Directional dark scrim ensuring legible white typography on the left */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111215] via-[#111215]/90 to-[#111215]/35 dark:from-[#121318] dark:via-[#121318]/90 dark:to-[#121318]/40 pointer-events-none"
        />

        <div className="relative z-10 max-w-2xl space-y-5 sm:space-y-6">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/15 text-[11px] font-medium text-neutral-200 max-w-full">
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
