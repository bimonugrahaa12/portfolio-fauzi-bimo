import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context';

interface ConsultationBannerProps {
  onOpenBooking: () => void;
}

export const ConsultationBanner: React.FC<ConsultationBannerProps> = ({ onOpenBooking }) => {
  const { t } = useApp();

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-3xl sm:rounded-[32px] overflow-hidden bg-[#111215] dark:bg-[#14151B] text-white p-6 sm:p-10 lg:p-14 border border-white/10 dark:border-white/[0.08] shadow-2xl group transition-colors"
      >
        {/* Subtle breathing ambient light graphic */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[250px] sm:h-[350px] bg-gradient-to-bl from-white/20 via-neutral-700/20 to-transparent blur-3xl pointer-events-none"
        />
        
        {/* Background texture overlay */}
        <div 
          className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none bg-cover bg-center group-hover:scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200')"
          }}
        />

        <div className="relative z-10 max-w-2xl space-y-5 sm:space-y-6">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-neutral-300 max-w-full">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin shrink-0" style={{ animationDuration: '6s' }} />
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
